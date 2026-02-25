from pydantic import BaseModel


class PredictRequest(BaseModel):
    age: int
    height: float
    weight: float
    systolic: float
    diastolic: float
    sex: int
    cholesterol: int
    glucose: int
    smoking: int
    alcohol: int
    physical_activity: int


class PredictResponse(BaseModel):
    probability: float
    risk_level: str
    shap_plot_base64: str
