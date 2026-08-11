# Plant Leaf Disease Classifier

This workspace contains a 38-class TensorFlow plant-disease classifier, a FastAPI backend, and a bilingual React + Vite frontend with an agriculture-focused farmer assistant.

## Structure

- `backend/` - FastAPI prediction service
- `backend/Models/final_model.h5` - 38-class multi-crop model (256 × 256 raw RGB input; preprocessing is built into the model)
- `backend/Models/class_indices (1).json` - class-to-index mapping for the final model
- `frontend/` - Vite React UI with English and Bangla guidance

## Run the backend

```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```

Set the OpenRouter key in the same PowerShell terminal before starting the backend:

```powershell
$env:OPENROUTER_API_KEY="replace_with_your_rotated_key"
$env:OPENROUTER_MODEL="qwen/qwen3-next-80b-a3b-instruct:free"
..\.venv\Scripts\python.exe -m uvicorn main:app --reload --port 8000
```

Keep the key on the backend only. Never place it in frontend source code.

The `/predict` endpoint accepts a plant-leaf image and returns the final model's most likely class with its confidence score.

The `/chat` endpoint sends recent conversation turns to a free OpenRouter-hosted conversational model with agriculture and pesticide-safety instructions. It can also use the current leaf prediction as uncertain context.

## Run the frontend

```bash
cd frontend
npm install
npm run dev
```

The frontend proxies requests to `http://localhost:8000` and lets the user switch between English and Bangla.
