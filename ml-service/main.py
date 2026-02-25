import json
import os

import joblib
import shap
import torch
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware

from models.schemas import PredictRequest, PredictResponse
from models.tabular_lstm import TabularLSTM, WrappedModel
from services import predictor

app = FastAPI(title="Heart Disease ML Service", version="2.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["POST", "GET"],
    allow_headers=["*"],
)

ML_DIR = os.path.join(os.path.dirname(os.path.abspath(__file__)), "ml")


@app.on_event("startup")
def load_ml_artifacts():
    with open(os.path.join(ML_DIR, "features.json"), "r") as f:
        feature_order = json.load(f)

    n_features = len(feature_order)

    raw = torch.load(
        os.path.join(ML_DIR, "model.pth"),
        map_location=torch.device("cpu"),
        weights_only=False,
    )

    base_model = TabularLSTM(n_features=n_features)
    if isinstance(raw, dict):
        base_model.load_state_dict(raw)
    else:
        base_model.load_state_dict(raw.state_dict())
    base_model.eval()

    wrapped_model = WrappedModel(base_model)
    wrapped_model.eval()

    scaler = joblib.load(os.path.join(ML_DIR, "scaler.pkl"))

    background = torch.zeros((50, n_features), dtype=torch.float32)
    explainer = shap.GradientExplainer(wrapped_model, background)

    predictor.initialize(wrapped_model, scaler, explainer, feature_order)


@app.post("/predict", response_model=PredictResponse)
def predict(request: PredictRequest):
    try:
        return predictor.run_prediction(request)
    except Exception as ex:
        raise HTTPException(status_code=500, detail=str(ex))


@app.get("/health")
def health():
    return {"status": "UP", "service": "heart-disease-ml-service"}
