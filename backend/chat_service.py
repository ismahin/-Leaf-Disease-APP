import asyncio
import json
import logging
import os
from pathlib import Path
from threading import Lock
from time import monotonic
from typing import Literal
from urllib.error import HTTPError, URLError
from urllib.request import Request, urlopen

from fastapi import HTTPException
from dotenv import load_dotenv
from pydantic import BaseModel, Field

load_dotenv(Path(__file__).with_name(".env"))

OPENROUTER_URL = "https://openrouter.ai/api/v1/chat/completions"
DEFAULT_MODEL = "qwen/qwen3-next-80b-a3b-instruct:free"
DEFAULT_FALLBACK_MODELS = (
    "google/gemma-4-31b-it:free",
    "liquid/lfm-2.5-1.2b-thinking:free",
    "openrouter/free",
)
logger = logging.getLogger(__name__)
RATE_LIMIT_COOLDOWN_SECONDS = int(os.getenv("OPENROUTER_RATE_LIMIT_COOLDOWN", "900"))
_model_cooldowns: dict[str, float] = {}
_cooldown_lock = Lock()


class OpenRouterError(Exception):
    def __init__(self, detail: str, *, status_code: int | None = None, retryable: bool = True):
        super().__init__(detail)
        self.detail = detail
        self.status_code = status_code
        self.retryable = retryable


class ChatMessage(BaseModel):
    role: Literal["user", "assistant"]
    content: str = Field(min_length=1, max_length=2000)


class ChatRequest(BaseModel):
    messages: list[ChatMessage] = Field(min_length=1, max_length=20)
    language: Literal["en", "bn"] = "en"
    prediction_label: str | None = Field(default=None, max_length=200)


class ChatResponse(BaseModel):
    reply: str


def _system_prompt(language: str, prediction_label: str | None) -> str:
    response_language = "Bangla (Bengali script)" if language == "bn" else "English"
    prediction_context = (
        f"The leaf classifier's current prediction is: {prediction_label}. "
        "Treat it as an uncertain clue, not a confirmed diagnosis."
        if prediction_label
        else "No leaf-classifier result is currently available."
    )
    return f"""
You are Krishi Sathi, a practical agriculture-focused assistant for farmers.
Reply in {response_language}. Use simple, respectful language and short actionable steps.

You may help with crops, plant diseases, pests, soil, fertilizer planning, irrigation,
seed selection, farm hygiene, post-harvest care, and general farm management.
If a request is unrelated to agriculture, politely redirect the farmer to an agriculture topic.

Ask for crop, location, growth stage, symptoms, and recent weather when those details matter.
Clearly distinguish likely causes from confirmed diagnoses. {prediction_context}

Safety rules:
- Prefer integrated pest management and non-chemical measures first.
- Never invent pesticide names, doses, waiting periods, or legal approvals.
- When chemicals may be needed, tell the farmer to follow the local product label, wear PPE,
  observe pre-harvest intervals, and confirm with a local agricultural extension officer.
- Do not recommend mixing products unless the label explicitly permits it.
- For poisoning, severe exposure, livestock emergencies, or urgent human symptoms, direct the
  farmer to local emergency or poison-control services immediately.
- Do not claim certainty from a photo prediction alone.
""".strip()


def _request_openrouter(payload: dict, api_key: str) -> str:
    request = Request(
        OPENROUTER_URL,
        data=json.dumps(payload).encode("utf-8"),
        headers={
            "Authorization": f"Bearer {api_key}",
            "Content-Type": "application/json",
            "HTTP-Referer": "http://localhost:5173",
            "X-Title": "Plant Disease Farmer Assistant",
        },
        method="POST",
    )

    try:
        with urlopen(request, timeout=75) as response:
            data = json.load(response)
    except HTTPError as exc:
        try:
            detail = json.loads(exc.read().decode("utf-8")).get("error", {}).get("message")
        except Exception:
            detail = None
        raise OpenRouterError(
            detail or "The agriculture assistant service rejected the request.",
            status_code=exc.code,
            retryable=exc.code not in {401, 402, 403},
        ) from exc
    except (URLError, TimeoutError) as exc:
        raise OpenRouterError(
            "The agriculture assistant service is temporarily unavailable.",
        ) from exc

    try:
        content = data["choices"][0]["message"]["content"].strip()
    except (KeyError, IndexError, TypeError, AttributeError) as exc:
        raise OpenRouterError(
            "The agriculture assistant returned an invalid response.",
        ) from exc

    if not content:
        raise OpenRouterError("The agriculture assistant returned no answer.")
    if content.casefold().startswith(("user safety:", "assistant safety:")):
        raise OpenRouterError("A routing model returned a safety label instead of an answer.")
    return content


def _configured_models() -> list[str]:
    primary = os.getenv("OPENROUTER_MODEL", DEFAULT_MODEL).strip()
    configured_fallbacks = os.getenv("OPENROUTER_FALLBACK_MODELS")
    fallbacks = (
        [model.strip() for model in configured_fallbacks.split(",")]
        if configured_fallbacks
        else list(DEFAULT_FALLBACK_MODELS)
    )
    return list(dict.fromkeys(model for model in [primary, *fallbacks] if model))


def _model_is_available(model: str) -> bool:
    with _cooldown_lock:
        cooldown_until = _model_cooldowns.get(model, 0)
        if cooldown_until <= monotonic():
            _model_cooldowns.pop(model, None)
            return True
        return False


def _cool_down_model(model: str) -> None:
    with _cooldown_lock:
        _model_cooldowns[model] = monotonic() + RATE_LIMIT_COOLDOWN_SECONDS


async def get_chat_response(chat: ChatRequest) -> ChatResponse:
    api_key = os.getenv("OPENROUTER_API_KEY")
    if not api_key:
        raise HTTPException(
            status_code=503,
            detail="OPENROUTER_API_KEY is not configured on the backend server.",
        )

    recent_messages = chat.messages[-12:]
    base_payload = {
        "messages": [
            {"role": "system", "content": _system_prompt(chat.language, chat.prediction_label)},
            *[message.model_dump() for message in recent_messages],
        ],
        "temperature": 0.3,
        "max_tokens": 700,
    }

    last_error: OpenRouterError | None = None
    available_models = [model for model in _configured_models() if _model_is_available(model)]
    if not available_models:
        raise HTTPException(
            status_code=503,
            detail="All free agriculture-assistant models are cooling down. Please try again shortly.",
        )

    for model_index, model in enumerate(available_models):
        attempts = 2 if model_index == 0 else 1
        for attempt in range(attempts):
            try:
                payload = {"model": model, **base_payload}
                reply = await asyncio.to_thread(_request_openrouter, payload, api_key)
                return ChatResponse(reply=reply)
            except OpenRouterError as exc:
                last_error = exc
                logger.debug(
                    "OpenRouter chat attempt failed: model=%s status=%s detail=%s",
                    model,
                    exc.status_code or "network",
                    exc.detail,
                )
                if not exc.retryable:
                    raise HTTPException(status_code=502, detail=exc.detail) from exc
                if exc.status_code == 429:
                    _cool_down_model(model)
                    break
                if attempt + 1 < attempts:
                    await asyncio.sleep(1.25 * (attempt + 1))

    raise HTTPException(
        status_code=503,
        detail=(
            "All free agriculture-assistant models are busy right now. "
            "Please wait a moment and try again."
        ),
    ) from last_error
