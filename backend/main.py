import os
import logging
from dotenv import load_dotenv
import joblib
from fastapi import FastAPI
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware
from fastapi import HTTPException

load_dotenv()
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

BASE_DIR = os.path.dirname(os.path.abspath(__file__))

app = FastAPI(title="Multiple Disease Detection API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

diabetes_model = joblib.load(open(os.path.join('backend', 'diabetes_model.pkl'), 'rb'))
diabetes_scaler = joblib.load(open(os.path.join('backend', 'diabetes_scaler.pkl'), 'rb'))

cancer_model = joblib.load(open(os.path.join('backend', 'cancer_model.pkl'), 'rb'))
cancer_scaler = joblib.load(open(os.path.join('backend', 'cancer_scaler.pkl'), 'rb'))

heart_model = joblib.load(open(os.path.join('backend', 'heart_model.pkl'), 'rb'))
heart_scaler = joblib.load(open(os.path.join('backend', 'heart_scaler.pkl'), 'rb'))

kidney_model = joblib.load(open(os.path.join('backend', 'kidney_model.pkl'), 'rb'))
kidney_scaler = joblib.load(open(os.path.join('backend', 'kidney_scaler.pkl'), 'rb'))

liver_model = joblib.load(open(os.path.join('backend', 'liver_model.pkl'), 'rb'))
liver_scaler = joblib.load(open(os.path.join('backend', 'liver_scaler.pkl'), 'rb'))

parkinsons_model = joblib.load(open(os.path.join('backend', 'parkinsons_model.pkl'), 'rb'))
parkinsons_scaler = joblib.load(open(os.path.join('backend', 'parkinsons_scaler.pkl'), 'rb'))


class CancerInput(BaseModel):
    concave: float
    area: float
    radius: float
    perimeter: float
    concavity: float


class DiabetesInput(BaseModel):
    pregnancies: int
    glucose: float
    bp: float
    bmi: float
    pedigree: float
    age: int


class HeartInput(BaseModel):
    age: int
    sex: int
    chest_pain: int
    rest_bp: float
    cholesterol: float
    blood_sugar: int
    ecg: int
    max_heart_rate: float
    exercise: int
    oldpeak: float
    slope: int
    ca: float
    thal: int


class KidneyInput(BaseModel):
    bp: float
    gravity: float
    albumin: float
    sugar: float
    rbc: int
    pbc: int
    pcclumps: int


class LiverInput(BaseModel):
    age: int
    total_bilirubin: float
    direct_bilirubin: float
    protein: float
    albumin: float
    agratio: float
    sgpt: float
    sgot: float
    alkphos: float


class ParkinsonsInput(BaseModel):
    fo: float
    fhi: float
    flo: float
    jitter_percent: float
    jitter_abs: float
    rap: float
    ppq: float
    ddp: float
    shimmer: float
    shimmer_db: float
    apq3: float
    apq5: float
    apq: float
    dda: float
    nhr: float
    hnr: float
    rpde: float
    dfa: float
    spread1: float
    spread2: float
    d2: float
    ppe: float


@app.get("/")
def root():
    return {"message": "Multiple Disease Detection API"}


@app.post("/predict/cancer")
def predict_cancer(data: CancerInput):
    try:
        import pandas as pd
        features_df = pd.DataFrame([{
            'concave': data.concave,
            'area': data.area,
            'radius': data.radius,
            'perimeter': data.perimeter,
            'concavity': data.concavity,
        }])
        features_scaled = cancer_scaler.transform(features_df)
        prediction = cancer_model.predict(features_scaled)[0]
        result = "Positive (Cancer detected)" if prediction == 1 else "Negative (No cancer detected)"
        return {"prediction": int(prediction), "result": result}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@app.post("/predict/diabetes")
def predict_diabetes(data: DiabetesInput):
    try:
        import pandas as pd
        features_df = pd.DataFrame([{
            'pregnancies': data.pregnancies,
            'glucose': data.glucose,
            'bp': data.bp,
            'bmi': data.bmi,
            'pedigree': data.pedigree,
            'age': data.age
        }])
        features_scaled = diabetes_scaler.transform(features_df)
        prediction = diabetes_model.predict(features_scaled)[0]
        result = "Positive (Diabetes detected)" if prediction == 1 else "Negative (No diabetes detected)"
        return {"prediction": int(prediction), "result": result}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@app.post("/predict/heart")
def predict_heart(data: HeartInput):
    try:
        import pandas as pd
        features_df = pd.DataFrame([{
            'age': data.age,
            'sex': data.sex,
            'chest_pain': data.chest_pain,
            'rest_bp': data.rest_bp,
            'cholesterol': data.cholesterol,
            'blood_sugar': data.blood_sugar,
            'ecg': data.ecg,
            'max_heart_rate': data.max_heart_rate,
            'exercise': data.exercise,
            'oldpeak': data.oldpeak,
            'slope': data.slope,
            'ca': data.ca,
            'thal': data.thal,
        }])
        features_scaled = heart_scaler.transform(features_df)
        prediction = heart_model.predict(features_scaled)[0]
        result = "Positive (Heart disease detected)" if prediction == 1 else "Negative (No heart disease)"
        return {"prediction": int(prediction), "result": result}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@app.post("/predict/kidney")
def predict_kidney(data: KidneyInput):
    try:
        import pandas as pd
        features_df = pd.DataFrame([{
            'bp': data.bp,
            'gravity': data.gravity,
            'albumin': data.albumin,
            'sugar': data.sugar,
            'rbc': data.rbc,
            'pbc': data.pbc,
            'pcclumps': data.pcclumps,
        }])
        features_scaled = kidney_scaler.transform(features_df)
        prediction = kidney_model.predict(features_scaled)[0]
        result = "Positive (Kidney disease detected)" if prediction == 1 else "Negative (No kidney disease)"
        return {"prediction": int(prediction), "result": result}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@app.post("/predict/liver")
def predict_liver(data: LiverInput):
    try:
        import pandas as pd
        features_df = pd.DataFrame([{
            'age': data.age,
            'total_bilirubin': data.total_bilirubin,
            'direct_bilirubin': data.direct_bilirubin,
            'protein': data.protein,
            'albumin': data.albumin,
            'agratio': data.agratio,
            'sgpt': data.sgpt,
            'sgot': data.sgot,
            'alkphos': data.alkphos,
        }])
        features_scaled = liver_scaler.transform(features_df)
        prediction = liver_model.predict(features_scaled)[0]
        result = "Positive (Liver disease detected)" if prediction == 1 else "Negative (No liver disease)"
        return {"prediction": int(prediction), "result": result}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@app.post("/predict/parkinsons")
def predict_parkinsons(data: ParkinsonsInput):
    try:
        import pandas as pd
        features_df = pd.DataFrame([{
            'fo': data.fo,
            'fhi': data.fhi,
            'flo': data.flo,
            'jitter_percent': data.jitter_percent,
            'jitter_abs': data.jitter_abs,
            'rap': data.rap,
            'ppq': data.ppq,
            'ddp': data.ddp,
            'shimmer': data.shimmer,
            'shimmer_db': data.shimmer_db,
            'apq3': data.apq3,
            'apq5': data.apq5,
            'apq': data.apq,
            'dda': data.dda,
            'nhr': data.nhr,
            'hnr': data.hnr,
            'rpde': data.rpde,
            'dfa': data.dfa,
            'spread1': data.spread1,
            'spread2': data.spread2,
            'd2': data.d2,
            'ppe': data.ppe,
        }])
        features_scaled = parkinsons_scaler.transform(features_df)
        prediction = parkinsons_model.predict(features_scaled)[0]
        result = "Positive (Parkinson's detected)" if prediction == 1 else "Negative (No Parkinson's)"
        return {"prediction": int(prediction), "result": result}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))