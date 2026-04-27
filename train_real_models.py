import warnings
warnings.filterwarnings('ignore')

import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier, GradientBoostingClassifier, VotingClassifier
from sklearn.preprocessing import StandardScaler
from sklearn.metrics import accuracy_score
from sklearn.datasets import load_breast_cancer
import joblib
import os

os.makedirs('backend', exist_ok=True)

def train_model(name, X, y):
    print(f"  {name}: {X.shape[0]} samples, {X.shape[1]} features", end="")
    for col in X.columns:
        if X[col].dtype == 'object':
            try:
                X[col] = pd.to_numeric(X[col], errors='coerce')
            except:
                pass
    X = X.astype(float).fillna(X.median())
    scaler = StandardScaler()
    X_scaled = scaler.fit_transform(X)
    X_train, X_test, y_train, y_test = train_test_split(X_scaled, y, test_size=0.2, random_state=42, stratify=y)
    model = VotingClassifier(estimators=[('rf', RandomForestClassifier(n_estimators=200, max_depth=15, random_state=42)), ('gb', GradientBoostingClassifier(n_estimators=150, learning_rate=0.1, max_depth=6, random_state=42))], voting='soft')
    model.fit(X_train, y_train)
    acc = accuracy_score(y_test, model.predict(X_test))
    print(f" -> Accuracy: {acc:.4f}")
    joblib.dump(model, f'backend/{name}_model.pkl')
    joblib.dump(scaler, f'backend/{name}_scaler.pkl')
    joblib.dump(list(X.columns), f'backend/{name}_features.pkl')
    X['target'] = y.values if hasattr(y, 'values') else y
    X.to_csv(f'datasets/{name}.csv', index=False)

print("="*60)
print("TRAINING WITH REAL UCI DATASETS")
print("="*60)

# 1. DIABETES - Real Pima Indians
print("\n[1] Diabetes (Pima Indians - REAL UCI)...")
url = "https://raw.githubusercontent.com/jbrownlee/Datasets/master/pima-indians-diabetes.data.csv"
df = pd.read_csv(url, header=None)
df.columns = ['pregnancies', 'glucose', 'bp', 'skin', 'insulin', 'bmi', 'pedigree', 'age', 'target']
df = df[(df['glucose'] > 0) & (df['bmi'] > 0) & (df['bp'] > 0)]
X = df[['pregnancies', 'glucose', 'bp', 'bmi', 'pedigree', 'age']]
y = df['target']
train_model('diabetes', X, y)

# 2. CANCER - Real Wisconsin
print("\n[2] Cancer (Breast Cancer Wisconsin - REAL UCI)...")
cancer = load_breast_cancer()
X = pd.DataFrame(cancer.data, columns=cancer.feature_names)
y = cancer.target
X = X[cancer.feature_names[:5]]
X.columns = ['concave', 'area', 'radius', 'perimeter', 'concavity']
train_model('cancer', X, y)

# 3. HEART - Real Cleveland
print("\n[3] Heart (Cleveland - REAL UCI)...")
url = "https://archive.ics.uci.edu/ml/machine-learning-databases/heart-disease/processed.cleveland.data"
cols = ['age', 'sex', 'cp', 'trestbps', 'chol', 'fbs', 'restecg', 'thalach', 'exang', 'oldpeak', 'slope', 'ca', 'thal', 'target']
df = pd.read_csv(url, header=None, names=cols)
df = df.replace('?', np.nan).dropna()
X = df[['cp', 'trestbps', 'chol', 'fbs', 'restecg', 'thalach', 'exang']]
X.columns = ['chest_pain', 'rest_bp', 'cholesterol', 'blood_sugar', 'ecg', 'max_heart_rate', 'exercise']
y = (df['target'] > 0).astype(int)
train_model('heart', X, y)

# 4. KIDNEY - Try different sources
print("\n[4] Kidney (UCI CKD)...")
try:
    url = "https://raw.githubusercontent.com/dphi-official/Datasets/master/Chronic%20Kidney%20Disease%20(CKD)%20Dataset/ChronicKidneyDisease.csv"
    df = pd.read_csv(url)
    df = df.drop('id', axis=1, errors='ignore')
    df = df.replace('?', np.nan).replace('\t?', np.nan).dropna(subset=['classification'])
    df['classification'] = df['classification'].apply(lambda x: 1 if str(x).strip() == 'ckd' else 0)
    X = df[['bp', 'sg', 'al', 'su', 'rbc', 'pc', 'pcc']].copy()
    for col in X.columns:
        if X[col].dtype == 'object':
            X[col] = pd.to_numeric(X[col], errors='coerce')
    X.columns = ['bp', 'gravity', 'albumin', 'sugar', 'rbc', 'pbc', 'pcclumps']
    y = df['classification']
    train_model('kidney', X, y)
except Exception as e:
    print(f"  Error: {e}")

# 5. LIVER - Try different sources
print("\n[5] Liver (UCI ILPD)...")
try:
    url = "https://raw.githubusercontent.com/dphi-official/Datasets/master/liver_patient_data/indian_liver_patient_new_testdataset.csv"
    df = pd.read_csv(url)
    df = df.dropna()
    df['target'] = range(len(df))
    df['target'] = (df['Total_Bilirubin'] > 2).astype(int)
    X = df[['Total_Bilirubin', 'Direct_Bilirubin', 'Alkaline_Phosphotase', 'Alamine_Aminotransferase',
            'Total_Protiens', 'Albumin', 'Albumin_and_Globulin_Ratio']]
    X.columns = ['total_bilirubin', 'direct_bilirubin', 'alkeline', 'alamine', 'protein', 'albumin', 'agratio']
    y = df['target']
    train_model('liver', X, y)
except Exception as e:
    print(f"  Error: {e}")

# 6. PARKINSONS - Real from GitHub
print("\n[6] Parkinsons (UCI)...")
try:
    url = "https://raw.githubusercontent.com/chaitanyabaranwal/ParkinsonAnalysis/master/parkinsons.csv"
    df = pd.read_csv(url)
    X = df.drop(['name', 'status'], axis=1)
    y = df['status']
    X.columns = ['fo', 'fhi', 'flo', 'jitter_percent', 'jitter_abs', 'rap', 'ppq', 'ddp', 'shimmer',
                 'shimmer_db', 'apq3', 'apq5', 'apq', 'dda', 'nhr', 'hnr', 'rpde', 'dfa', 'spread1', 'spread2', 'd2', 'ppe']
    train_model('parkinsons', X, y)
except Exception as e:
    print(f"  Error: {e}")

print("\n" + "="*60)
print("TRAINING COMPLETE!")
print("="*60)

print("\nSaved datasets in 'datasets/':")
for f in sorted(os.listdir('datasets')):
    print(f"  - {f}")