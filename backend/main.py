import io
from pathlib import Path

import numpy as np
from fastapi import FastAPI, File, HTTPException, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from PIL import Image

from chat_service import ChatRequest, ChatResponse, get_chat_response
from model_service import PlantDiseaseModel

app = FastAPI(title="Plant Leaf Disease API", version="2.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

backend_dir = Path(__file__).resolve().parent

model = PlantDiseaseModel(
    model_path=backend_dir / "Models" / "final_model.h5",
    class_indices_path=backend_dir / "Models" / "class_indices (1).json",
    image_size=(256, 256),
    normalize_pixels=False,
)


@app.get("/health")
def health() -> dict:
    return {
        "status": "ok",
        "model": "final_model",
        "classes": len(model.class_labels),
        "image_size": model.image_size,
    }


@app.post("/predict")
async def predict(file: UploadFile = File(...)) -> dict:
    if not file.content_type or not file.content_type.startswith("image/"):
        raise HTTPException(status_code=400, detail="Please upload a valid image file.")

    try:
        content = await file.read()
        image = Image.open(io.BytesIO(content)).convert("RGB")
    except Exception as exc:
        raise HTTPException(status_code=400, detail="Could not read the uploaded image.") from exc

    prediction = model.predict(image)
    return prediction


@app.post("/chat", response_model=ChatResponse)
async def chat(request: ChatRequest) -> ChatResponse:
    return await get_chat_response(request)
