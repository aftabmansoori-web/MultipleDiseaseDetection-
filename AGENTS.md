# AGENTS.md - Multiple Disease Detection

## Architecture
- **Backend**: FastAPI (Python) at `http://127.0.0.1:8000`
- **Frontend**: React 18 + Vite at `http://127.0.0.1:5173`
- **ML**: 6 VotingClassifier models (RandomForest + GradientBoosting) saved as `.pkl` in `backend/`
- **Datasets**: CSV files in `datasets/` sourced from UCI, sklearn, GitHub

## Developer Commands

### Start both servers
```bash
# Terminal 1 - Backend (run from project root)
python -m uvicorn backend.main:app --host 127.0.0.1 --port 8000

# Terminal 2 - Frontend
cd frontend && npm run dev
```

### Retrain all models
```bash
python train_real_models.py
```
Downloads real datasets from URLs, trains models, saves artifacts to `backend/` and datasets to `datasets/`.

### Validate frontend ranges against datasets
```bash
python check_ranges.py
```

## Critical Quirks

### Path assumptions
- `backend/main.py` loads models with `os.path.join('backend', '...')` - must run uvicorn from **project root**, not from `backend/`
- `start_servers.bat` and `run_backend.ps1` use `%~dp0` / `$PSScriptRoot` for repo-relative paths

### Fake confidence scores
- Frontend generates random confidence: `Math.floor(70 + Math.random() * 25)` in each disease page
- Backend does NOT return confidence/probability - only binary prediction (0 or 1)

### Google GenAI dependency
- `google.genai` in `backend/requirements.txt` but not imported or used anywhere
- `backend/.env` contains a GEMINI_API_KEY - likely for planned explanation/chat features

### Vite proxy config
- `vite.config.js` proxies `/predict`, `/explain`, `/chat` to backend
- Frontend `api.js` uses hardcoded `baseURL: 'http://127.0.0.1:8000'` - proxy not actually used for prediction calls

### `pandas` imported inside endpoints
- Each endpoint does `import pandas as pd` inside the function - inefficient but works

### Liver dataset data quality
- UCI ILPD source has `sgpt: 2.7-9.6`, `sgot: 0.9-5.5`, `alkphos: 0.3-2.8` - values are orders of magnitude below real medical lab ranges
- Model was trained on these values; predictions only work for inputs within these same narrow ranges
- Frontend hints omit unit labels (IU/L) to avoid misleading users

## Disease Input Features

| Disease | Features |
|---------|----------|
| Cancer | concave, area, radius, perimeter, concavity |
| Diabetes | pregnancies, glucose, bp, bmi, pedigree, age |
| Heart | age, sex, chest_pain, rest_bp, cholesterol, blood_sugar, ecg, max_heart_rate, exercise, oldpeak, slope, ca, thal |
| Kidney | bp, gravity, albumin, sugar, pus_cell, pus_cell_clumps |
| Liver | age, total_bilirubin, direct_bilirubin, protein, albumin, agratio, sgpt, sgot, alkphos |
| Parkinsons | 22 voice features (fo, fhi, flo, jitter_*, shimmer_*, etc.) |

## Adding a New Disease
1. Add training data source to `train_real_models.py`
2. Add model/scaler/features pickle saving
3. Add Pydantic input model + `POST /predict/{disease}` endpoint in `backend/main.py`
4. Add `predict{Disease}` export in `frontend/src/services/api.js`
5. Create `frontend/src/pages/{Disease}.jsx` with form and validation
6. Add route in `frontend/src/App.jsx`
7. Add nav item in `frontend/src/components/Layout.jsx`
8. Add info to `frontend/src/components/ExplanationPanel.jsx` diseaseInfo object
