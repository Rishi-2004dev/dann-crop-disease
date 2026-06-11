import os
import time
import torch
from collections import defaultdict
from contextlib import asynccontextmanager

from fastapi import FastAPI, File, UploadFile, HTTPException, Request, Depends
from fastapi.middleware.cors import CORSMiddleware
from fastapi.security import APIKeyHeader
from huggingface_hub import hf_hub_download

from model import DANN_ResNet
from inference import predict, CLASS_NAMES

# ── Constants ─────────────────────────────────────────────────────────────────
HF_REPO_ID        = "Rishi-2004v/dann-crop-disease"
HF_FILENAME       = "DANN_ResNet50_AllLayers_30Epochs.pth"
API_KEY           = os.getenv("API_KEY", "dev-key-change-in-production")
MAX_FILE_SIZE_MB  = 10
ALLOWED_TYPES     = {"image/jpeg", "image/png", "image/jpg"}
RATE_LIMIT        = 10
RATE_WINDOW       = 60

# ── Rate limiter ──────────────────────────────────────────────────────────────
request_log: dict = defaultdict(list)

def is_rate_limited(ip: str) -> bool:
    now = time.time()
    request_log[ip] = [t for t in request_log[ip] if now - t < RATE_WINDOW]
    if len(request_log[ip]) >= RATE_LIMIT:
        return True
    request_log[ip].append(now)
    return False

# ── API Key Security ──────────────────────────────────────────────────────────
api_key_header = APIKeyHeader(name="X-API-Key", auto_error=False)

def verify_api_key(api_key: str = Depends(api_key_header)):
    if api_key != API_KEY:
        raise HTTPException(status_code=403, detail="Invalid or missing API key.")

# ── Model container ───────────────────────────────────────────────────────────
model_store = {}

# ── Startup/Shutdown ──────────────────────────────────────────────────────────
@asynccontextmanager
async def lifespan(app: FastAPI):
    print("Downloading model from HuggingFace...")
    model_path = hf_hub_download(repo_id=HF_REPO_ID, filename=HF_FILENAME)

    device = torch.device("cuda" if torch.cuda.is_available() else "cpu")
    print(f"Device: {device}")

    model = DANN_ResNet(num_classes=7)
    checkpoint = torch.load(model_path, map_location=device)
    model.load_state_dict(checkpoint["model_state_dict"])
    model.to(device)
    model.eval()

    model_store["model"]  = model
    model_store["device"] = device
    print("Model loaded. Server ready.")

    yield

    model_store.clear()
    print("Model unloaded. Server shutting down.")

# ── App ───────────────────────────────────────────────────────────────────────
app = FastAPI(
    title="DANN Crop Disease API",
    description="Domain-Adversarial Neural Network — PlantVillage → CCMT Ghana field transfer",
    version="1.0.0",
    lifespan=lifespan
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# ── Endpoints ─────────────────────────────────────────────────────────────────

@app.get("/health")
def health():
    return {
        "status": "ok",
        "model_loaded": "model" in model_store,
        "device": str(model_store.get("device", "not loaded"))
    }


@app.get("/classes")
def classes():
    return {"classes": CLASS_NAMES}


@app.post("/predict")
async def predict_endpoint(
    request: Request,
    file: UploadFile = File(...),
    api_key: str = Depends(verify_api_key)
):
    # 1. Rate limit check
    client_ip = request.client.host
    if is_rate_limited(client_ip):
        raise HTTPException(
            status_code=429,
            detail="Too many requests. Max 10 per minute."
        )

    # 2. File type check
    if file.content_type not in ALLOWED_TYPES:
        raise HTTPException(
            status_code=400,
            detail=f"Invalid file type '{file.content_type}'. Only JPG and PNG allowed."
        )

    # 3. File size check
    image_bytes = await file.read()
    size_mb = len(image_bytes) / (1024 * 1024)
    if size_mb > MAX_FILE_SIZE_MB:
        raise HTTPException(
            status_code=400,
            detail=f"File too large ({size_mb:.1f}MB). Max {MAX_FILE_SIZE_MB}MB allowed."
        )

    # 4. Inference
    try:
        result = predict(
            model=model_store["model"],
            image_bytes=image_bytes,
            device=model_store["device"]
        )
    except Exception:
        raise HTTPException(
            status_code=500,
            detail="Inference failed. Check image format."
        )

    return result