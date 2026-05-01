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

def train_and_evaluate(name, X, y):
    print(f'\n=== {name.upper()} ===')
    print(f'Samples: {len(X)}, Features: {X.shape[1]}')
    
    for col in X.columns:
        X[col] = pd.to_numeric(X[col], errors='coerce')
    X = X.fillna(X.median())
    print(f'Target: {dict(pd.Series(y).value_counts())}')
    
    scaler = StandardScaler()
    X_scaled = scaler.fit_transform(X)
    
    X_train, X_test, y_train, y_test = train_test_split(X_scaled, y, test_size=0.2, random_state=42, stratify=y)
    
    model = VotingClassifier(
        estimators=[
            ('rf', RandomForestClassifier(n_estimators=200, max_depth=15, random_state=42)),
            ('gb', GradientBoostingClassifier(n_estimators=150, learning_rate=0.1, max_depth=6, random_state=42)),
        ],
        voting='soft'
    )
    model.fit(X_train, y_train)
    acc = accuracy_score(y_test, model.predict(X_test))
    print(f'Accuracy: {acc*100:.1f}%')
    
    joblib.dump(model, f'backend/{name}_model.pkl')
    joblib.dump(scaler, f'backend/{name}_scaler.pkl')
    joblib.dump(list(X.columns), f'backend/{name}_features.pkl')
    
    X['target'] = y
    X.to_csv(f'datasets/{name}.csv', index=False)
    return acc

print('=' * 60)
print('TRAINING WITH REAL DATASETS')
print('=' * 60)

# 1. Diabetes
print('\n[1] Diabetes - Pima Indians (REAL UCI)')
df = pd.read_csv('https://raw.githubusercontent.com/jbrownlee/Datasets/master/pima-indians-diabetes.data.csv', header=None)
df.columns = ['pregnancies', 'glucose', 'bp', 'skin', 'insulin', 'bmi', 'pedigree', 'age', 'target']
df = df[(df['glucose'] > 0) & (df['bmi'] > 0) & (df['bp'] > 0)]
X = df[['pregnancies', 'glucose', 'bp', 'bmi', 'pedigree', 'age']]
y = df['target']
train_and_evaluate('diabetes', X, y)

# 2. Cancer
print('\n[2] Cancer - Breast Cancer Wisconsin (REAL)')
cancer = load_breast_cancer()
X = pd.DataFrame(cancer.data, columns=cancer.feature_names)
y = cancer.target
X = X[cancer.feature_names[:5]]
X.columns = ['concave', 'area', 'radius', 'perimeter', 'concavity']
train_and_evaluate('cancer', X, y)

# 3. Heart
print('\n[3] Heart - Cleveland (REAL UCI)')
url = 'https://archive.ics.uci.edu/ml/machine-learning-databases/heart-disease/processed.cleveland.data'
cols = ['age', 'sex', 'cp', 'trestbps', 'chol', 'fbs', 'restecg', 'thalach', 'exang', 'oldpeak', 'slope', 'ca', 'thal', 'target']
df = pd.read_csv(url, header=None, names=cols)
df = df.replace('?', np.nan).dropna()
X = df.drop('target', axis=1)
X.columns = ['age', 'sex', 'chest_pain', 'rest_bp', 'cholesterol', 'blood_sugar', 'ecg', 'max_heart_rate', 'exercise', 'oldpeak', 'slope', 'ca', 'thal']
y = (df['target'] > 0).astype(int)
train_and_evaluate('heart', X, y)

# 4. Kidney - REAL from GitHub
print('\n[4] Kidney - Chronic Kidney Disease (REAL)')
df = pd.read_csv('https://raw.githubusercontent.com/akshay-iyer/Machine-Learning-problems/master/chronic_kidney_disease_full.csv', dtype=str)
df = df.replace('NA', np.nan)
for col in ['rbc', 'pc', 'pcc']:
    df[col] = df[col].map({'normal': 1, 'abnormal': 0, 'present': 1, 'notpresent': 0})
df['class'] = df['class'].map({'ckd': 1, 'notckd': 0})
for col in df.columns:
    df[col] = pd.to_numeric(df[col], errors='coerce')
df = df[df['class'].notna()]
X = df[['bp', 'sg', 'al', 'su', 'pc', 'pcc']].dropna()
X.columns = ['bp', 'gravity', 'albumin', 'sugar', 'pus_cell', 'pus_cell_clumps']
y = df.loc[X.index, 'class'].astype(int)
train_and_evaluate('kidney', X, y)

# 5. Liver - REAL UCI
print('\n[5] Liver - ILPD (REAL UCI)')
url = 'https://archive.ics.uci.edu/ml/machine-learning-databases/00225/Indian%20Liver%20Patient%20Dataset%20(ILPD).csv'
df = pd.read_csv(url, header=None)
df.columns = ['age', 'gender', 'tb', 'db', 'tp', 'alb', 'agratio', 'sgpt', 'sgot', 'alkphos', 'selector']
# Convert numeric columns
for col in ['tb', 'db', 'tp', 'alb', 'agratio', 'sgpt', 'sgot', 'alkphos']:
    df[col] = pd.to_numeric(df[col], errors='coerce')
for col in ['age', 'selector']:
    df[col] = pd.to_numeric(df[col], errors='coerce')
df = df.dropna(subset=['selector', 'age'])
X = df[['age', 'tb', 'db', 'tp', 'alb', 'agratio', 'sgpt', 'sgot', 'alkphos']].copy()
X.columns = ['age', 'total_bilirubin', 'direct_bilirubin', 'protein', 'albumin', 'agratio', 'sgpt', 'sgot', 'alkphos']
y = df['selector'].apply(lambda x: x - 1 if pd.notna(x) else np.nan)  # Convert 1,2 to 0,1
y = y.fillna(y.mode()[0]).astype(int)
print(f'Liver: {len(X)} samples')
train_and_evaluate('liver', X, y)

# 6. Parkinsons - REAL UCI
print('\n[6] Parkinsons - UCI')
url = 'https://archive.ics.uci.edu/ml/machine-learning-databases/parkinsons/parkinsons.data'
df = pd.read_csv(url, header=None, skiprows=1)  # Skip header row
X = df.iloc[:, 1:23]
X.columns = ['fo', 'fhi', 'flo', 'jitter_percent', 'jitter_abs', 'rap', 'ppq', 'ddp', 'shimmer', 'shimmer_db', 'apq3', 'apq5', 'apq', 'dda', 'nhr', 'hnr', 'rpde', 'dfa', 'spread1', 'spread2', 'd2', 'ppe']
y = df[17].astype(int)
train_and_evaluate('parkinsons', X, y)

print('\n' + '=' * 60)
print('COMPLETE')
print('=' * 60)