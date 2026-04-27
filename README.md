# Multiple Disease Detection

A Streamlit-based web application for predicting multiple diseases using machine learning models.

![Demo](https://user-images.githubusercontent.com/95062628/205396242-b79cf5f8-3b82-43f5-bbef-06b8b8c49458.gif)

## Live App

[Multiple Disease Detection App](https://gmayuri1904-multiple-disease-detection-app-e09xhm.streamlit.app/)

## Features

- Breast Cancer Prediction
- Diabetes Prediction
- Heart Disease Prediction
- Kidney Disease Prediction
- Liver Disease Prediction
- Parkinson's Disease Prediction

## Installation

```bash
pip install -r requirements.txt
```

## Usage

```bash
streamlit run app.py
```

## Models Used

| Disease | Model File |
|---------|-----------|
| Breast Cancer | cancer_model.pkl |
| Diabetes | diabetes_model.pkl |
| Heart Disease | heart_model.pkl |
| Kidney Disease | kidney_model.pkl |
| Liver Disease | liver_model.pkl |
| Parkinson's Disease | parkinsons_model.pkl |

## Datasets

1. [Breast Cancer](https://www.kaggle.com/uciml/breast-cancer-wisconsin-data): Wisconsin Breast Cancer Dataset
2. [Diabetes](https://www.kaggle.com/uciml/pima-indians-diabetes-database): Pima Indians Diabetes Dataset
3. [Heart](https://www.kaggle.com/ronitf/heart-disease-uci): Heart Disease Dataset
4. [Kidney](https://www.kaggle.com/mansoordaku/ckdisease): Chronic Kidney Disease Dataset
5. [Liver](https://www.kaggle.com/uciml/indian-liver-patient-records): Indian Liver Patient Records
6. [Parkinson's](https://www.kaggle.com/datasets/thecansin/parkinsons-data-set): Parkinson's Disease Data Set

## Tech Stack

- Python
- Streamlit
- Scikit-learn
- NumPy
- Joblib/Pickle
- streamlit-option-menu

## Deployment

Deployed on Streamlit Community Cloud.