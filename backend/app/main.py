from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from pydantic import BaseModel

import joblib
import numpy as np

from chatbot import conversation_flow

model = joblib.load(
    "../saved_model/heart_model.pkl"
)

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class HeartData(BaseModel):

    age: int
    sex: int
    cp: int
    trestbps: int
    chol: int
    fbs: int
    restecg: int
    thalach: int
    exang: int
    oldpeak: float
    slope: int
    ca: int
    thal: int



@app.get("/")
def home():

    return {
        "message": "Heart Disease Prediction API Running"
    }

@app.get("/chat/questions")
def get_questions():

    return conversation_flow

@app.post("/predict")
def predict(data: HeartData):

    input_data = np.array([
        [
            data.age,
            data.sex,
            data.cp,
            data.trestbps,
            data.chol,
            data.fbs,
            data.restecg,
            data.thalach,
            data.exang,
            data.oldpeak,
            data.slope,
            data.ca,
            data.thal
        ]
    ])

    prediction = model.predict(
        input_data
    )[0]

    probability = model.predict_proba(
        input_data
    )[0][1]

    result = (
        "High Risk"
        if prediction == 1
        else "Low Risk"
    )

    if prediction == 1:

        recommendation = [
            "Consult a cardiologist",
            "Reduce cholesterol intake",
            "Monitor blood pressure regularly",
            "Maintain daily physical activity",
            "Avoid smoking and alcohol"
        ]

    else:

        recommendation = [
            "Maintain a healthy lifestyle",
            "Exercise regularly",
            "Continue balanced nutrition",
            "Monitor heart health periodically"
        ]


    return {

        "prediction": result,

        "confidence": round(
            probability * 100,
            2
        ),

        "recommendations": recommendation
    }