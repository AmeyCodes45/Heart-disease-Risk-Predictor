# ML Model Files

Place the following files in this directory before starting the service:

| File | Description |
|---|---|
| `model.pkl` | Trained scikit-learn classifier saved with `joblib.dump()` |
| `scaler.pkl` | Fitted StandardScaler saved with `joblib.dump()` |
| `explainer.pkl` | SHAP explainer saved with `joblib.dump()` |
| `features.json` | JSON array of feature names in the exact order expected by the model |

### features.json format example
```json
[
  "age", "sex", "chestPainType", "systolicBP", "diastolicBP",
  "cholesterol", "fastingBloodSugar", "restingEcg", "maxHeartRateAchieved",
  "exerciseAngina", "oldpeak", "stSlope", "numberOfMajorVessels",
  "thalassemia", "glucose", "weight", "height", "waistCircumference",
  "heartRate", "smokingStatus", "physicalActivityLevel", "alcoholConsumption",
  "stressLevel", "sleepHours", "dietQuality", "bmi",
  "meanArterialPressure", "pulsePressure"
]
```

The order in `features.json` must exactly match the column order used during model training.
