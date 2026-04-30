$ErrorActionPreference = "SilentlyContinue"
cd C:\Users\aftab\multiple-disease-detection
python -m uvicorn backend.main:app --host 127.0.0.1 --port 8000