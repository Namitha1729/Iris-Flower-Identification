
from pathlib import Path

import joblib
import pandas as pd
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field


# 1. Initialize FastAPI
app = FastAPI(
    title="Iris Flower Identification API",
    description="Predict Iris flower species using a trained KNN model.",
    version="1.0.0"
)


# 2. Enable CORS for the React frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
    "http://localhost:5173",
    "http://127.0.0.1:5173",
    "https://iris-flower-identification-dqi7.vercel.app",
    "https://iris-flower-identification-dqi7-ky6bv9won-ms04monicas-projects.vercel.app",
],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)




# 3. Load the trained KNN pipeline
MODEL_PATH = Path(__file__).parent / "iris_knn_model.pkl"

model = joblib.load(MODEL_PATH)


# 4. Define the input structure
class FlowerMeasurements(BaseModel):

    sepal_length: float = Field(gt=0, allow_inf_nan=False)
    sepal_width: float = Field(gt=0, allow_inf_nan=False)
    petal_length: float = Field(gt=0, allow_inf_nan=False)
    petal_width: float = Field(gt=0, allow_inf_nan=False)


# 5. Define species IDs
SPECIES_IDS = {
    "iris-setosa": 0,
    "iris-versicolor": 1,
    "iris-virginica": 2
}


# 6. Health check endpoint
@app.get("/health")
def health_check():

    return {
        "status": "healthy",
        "model_loaded": True
    }


# 7. Model information endpoint
@app.get("/model-info")
def model_info():

    return {
        "algorithm": "K-Nearest Neighbors",
        "neighbors": model.named_steps["knn"].n_neighbors,
        "distance_metric": "Manhattan",
        "weights": "uniform",
        "features": [
            "SepalLengthCm",
            "SepalWidthCm",
            "PetalLengthCm",
            "PetalWidthCm"
        ]
    }


# 8. Prediction endpoint
@app.post("/predict")
def predict_flower(data: FlowerMeasurements):

    # Convert incoming measurements into a DataFrame
    input_data = pd.DataFrame(
        [[
            data.sepal_length,
            data.sepal_width,
            data.petal_length,
            data.petal_width
        ]],
        columns=[
            "SepalLengthCm",
            "SepalWidthCm",
            "PetalLengthCm",
            "PetalWidthCm"
        ]
    )

    # Predict the species
    prediction = model.predict(input_data)[0]

    # Get KNN vote distribution
    probabilities = model.predict_proba(input_data)[0]

    knn = model.named_steps["knn"]

    class_votes = {
        species: int(round(probability * knn.n_neighbors))
        for species, probability in zip(knn.classes_, probabilities)
    }

    return {
        "predicted_species": prediction,
        "species_id": SPECIES_IDS[prediction],
        "class_votes": class_votes
    }
