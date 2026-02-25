import base64
import io

import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
import numpy as np
import shap
import torch

from models.schemas import PredictRequest, PredictResponse

_WRAPPED_MODEL = None
_SCALER = None
_EXPLAINER = None
_FEATURE_ORDER = None


def initialize(wrapped_model, scaler, explainer, feature_order):
    global _WRAPPED_MODEL, _SCALER, _EXPLAINER, _FEATURE_ORDER
    _WRAPPED_MODEL = wrapped_model
    _SCALER = scaler
    _EXPLAINER = explainer
    _FEATURE_ORDER = feature_order


def run_prediction(request: PredictRequest) -> PredictResponse:
    age_years = float(request.age)
    height_m = request.height / 100.0
    bmi = request.weight / (height_m ** 2)
    map_val = (2.0 * request.diastolic + request.systolic) / 3.0
    pulse_pressure = request.systolic - request.diastolic

    raw_map = {
        "age_years": age_years,
        "BMI": bmi,
        "MAP": map_val,
        "pulse_pressure": pulse_pressure,
        "gender": float(request.sex),
        "cholesterol": float(request.cholesterol),
        "gluc": float(request.glucose),
        "smoke": float(request.smoking),
        "alco": float(request.alcohol),
        "active": float(request.physical_activity),
    }

    original_values = [raw_map[f] for f in _FEATURE_ORDER]

    feature_vector = np.array(original_values, dtype=np.float64).reshape(1, -1)
    scaled_np = _SCALER.transform(feature_vector).astype(np.float32)
    tensor_input = torch.tensor(scaled_np, dtype=torch.float32)

    _WRAPPED_MODEL.eval()
    with torch.no_grad():
        probability = float(_WRAPPED_MODEL(tensor_input).item())

    if probability < 0.3:
        risk_level = "LOW"
    elif probability < 0.6:
        risk_level = "MODERATE"
    else:
        risk_level = "HIGH"

    background_tensor = torch.zeros((1, len(_FEATURE_ORDER)), dtype=torch.float32)
    with torch.no_grad():
        base_value = float(_WRAPPED_MODEL(background_tensor).item())

    shap_values_raw = _EXPLAINER.shap_values(tensor_input)
    shap_vals_flat = np.array(shap_values_raw).flatten()

    # ── SHAP force plot ────────────────────────────────────────────────────
    plt.figure(figsize=(15, 12))
    shap.force_plot(
        base_value,
        shap_vals_flat,
        original_values,
        feature_names=list(_FEATURE_ORDER),
        matplotlib=True,
        show=False,
    )
    plt.tight_layout()

    buf = io.BytesIO()
    plt.savefig(
        buf,
        format="png",
        dpi=300,
        bbox_inches="tight",
        pad_inches=0.1,
    )
    plt.close()
    buf.seek(0)
    shap_plot_base64 = base64.b64encode(buf.read()).decode("utf-8")

    return PredictResponse(
        probability=round(probability, 6),
        risk_level=risk_level,
        shap_plot_base64=shap_plot_base64,
    )
