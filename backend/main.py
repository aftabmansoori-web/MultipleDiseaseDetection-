import os
import logging
from dotenv import load_dotenv
import joblib
from fastapi import FastAPI
from pydantic import BaseModel, Field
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
    concave: float = Field(ge=6.98, le=28.11)
    area: float = Field(ge=9.71, le=39.28)
    radius: float = Field(ge=43.79, le=188.5)
    perimeter: float = Field(ge=143.5, le=2501)
    concavity: float = Field(ge=0.052, le=0.164)


class DiabetesInput(BaseModel):
    pregnancies: int = Field(ge=0, le=17)
    glucose: float = Field(ge=44, le=199)
    bp: float = Field(ge=24, le=122)
    bmi: float = Field(ge=18.2, le=67.1)
    pedigree: float = Field(ge=0.078, le=2.42)
    age: int = Field(ge=21, le=81)


class HeartInput(BaseModel):
    age: int = Field(ge=29, le=77)
    sex: int = Field(ge=0, le=1)
    chest_pain: int = Field(ge=1, le=4)
    rest_bp: float = Field(ge=94, le=200)
    cholesterol: float = Field(ge=126, le=564)
    blood_sugar: int = Field(ge=0, le=1)
    ecg: int = Field(ge=0, le=2)
    max_heart_rate: float = Field(ge=71, le=202)
    exercise: int = Field(ge=0, le=1)
    oldpeak: float = Field(ge=0, le=6.2)
    slope: int = Field(ge=1, le=3)
    ca: float = Field(ge=0, le=3)
    thal: int = Field(ge=3, le=7)


class KidneyInput(BaseModel):
    bp: float = Field(ge=50, le=120)
    gravity: float = Field(ge=1.005, le=1.025)
    albumin: float = Field(ge=0, le=5)
    sugar: float = Field(ge=0, le=5)
    pus_cell: int = Field(ge=0, le=1)
    pus_cell_clumps: int = Field(ge=0, le=1)


class LiverInput(BaseModel):
    age: int = Field(ge=4, le=90)
    total_bilirubin: float = Field(ge=0.4, le=75)
    direct_bilirubin: float = Field(ge=0.1, le=19.7)
    protein: float = Field(ge=63, le=2110)
    albumin: float = Field(ge=10, le=2000)
    agratio: float = Field(ge=10, le=4929)
    sgpt: float = Field(ge=2.7, le=9.6)
    sgot: float = Field(ge=0.9, le=5.5)
    alkphos: float = Field(ge=0.3, le=2.8)


class ParkinsonsInput(BaseModel):
    fo: float = Field(ge=88, le=261)
    fhi: float = Field(ge=102, le=593)
    flo: float = Field(ge=65, le=240)
    jitter_percent: float = Field(ge=0, le=0.034)
    jitter_abs: float = Field(ge=0, le=0.0003)
    rap: float = Field(ge=0, le=0.022)
    ppq: float = Field(ge=0, le=0.02)
    ddp: float = Field(ge=0, le=0.065)
    shimmer: float = Field(ge=0.009, le=0.12)
    shimmer_db: float = Field(ge=0.085, le=1.31)
    apq3: float = Field(ge=0, le=0.06)
    apq5: float = Field(ge=0.005, le=0.08)
    apq: float = Field(ge=0.007, le=0.14)
    dda: float = Field(ge=0.013, le=0.17)
    nhr: float = Field(ge=0, le=0.315)
    hnr: float = Field(ge=8, le=34)
    rpde: float = Field(ge=0, le=1)
    dfa: float = Field(ge=0.256, le=0.686)
    spread1: float = Field(ge=0.574, le=0.826)
    spread2: float = Field(ge=-7.965, le=-2.434)
    d2: float = Field(ge=0.006, le=0.451)
    ppe: float = Field(ge=1.42, le=3.68)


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
        logger.info(f"Diabetes prediction received: {data}")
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
        logger.error(f"Diabetes prediction error: {e}")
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
            'pus_cell': data.pus_cell,
            'pus_cell_clumps': data.pus_cell_clumps,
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