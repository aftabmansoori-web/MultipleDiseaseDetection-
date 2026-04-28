import pandas as pd
import re

print('=== FRONTEND vs DATASET RANGES ===')
print()

df_datasets = {}
for disease in ['diabetes', 'cancer', 'heart', 'kidney', 'liver', 'parkinsons']:
    df_datasets[disease] = pd.read_csv(f'datasets/{disease}.csv')

files = {
    'Diabetes': 'frontend/src/pages/Diabetes.jsx',
    'Cancer': 'frontend/src/pages/Cancer.jsx',
    'Heart': 'frontend/src/pages/Heart.jsx',
    'Kidney': 'frontend/src/pages/Kidney.jsx',
    'Liver': 'frontend/src/pages/Liver.jsx',
    'Parkinsons': 'frontend/src/pages/Parkinsons.jsx',
}

for name, path in files.items():
    disease = name.lower()
    with open(path, 'r', encoding='utf-8') as f:
        content = f.read()
    
    print(f'=== {name.upper()} ===')
    
    # Extract ranges from inputRanges object
    ranges = {}
    pattern = r"(\w+):\s*\{[^}]*min:\s*([0-9.\-]+)[^}]*max:\s*([0-9.\-]+)"
    matches = re.findall(pattern, content)
    for match in matches:
        f, min_v, max_v = match
        ranges[f] = (float(min_v), float(max_v))
    
    # Compare with dataset
    df = df_datasets[disease]
    mismatches = []
    for col in df.columns:
        if col == 'target':
            continue
        ds_min = df[col].min()
        ds_max = df[col].max()
        ds_mean = df[col].mean()
        
        if col in ranges:
            fe_min, fe_max = ranges[col]
            # Check if data range is outside frontend range
            if ds_min < fe_min or ds_max > fe_max:
                mismatches.append(f'  {col}: FRONTEND {fe_min}-{fe_max} vs DATA {ds_min:.1f}-{ds_max:.1f} (mean {ds_mean:.1f})')
            else:
                print(f'  {col}: OK ({fe_min}-{fe_max})')
        else:
            print(f'  {col}: (no range limit)')
    
    if mismatches:
        print('  WARNINGS:')
        for m in mismatches:
            print(f'    {m}')
    print()