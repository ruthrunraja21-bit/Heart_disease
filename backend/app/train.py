import pandas as pd
import joblib

from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import (
    accuracy_score,
    classification_report,
    confusion_matrix
)

df = pd.read_csv(
    "../dataset/heart.csv"
)

print("\nDATASET PREVIEW:\n")

print(df.head())

print("\nTARGET VALUE COUNTS:\n")

print(df["target"].value_counts())

df["target"] = df["target"].replace({
    0: 1,
    1: 0
})

X = df.drop(
    "target",
    axis=1
)

y = df["target"]

X_train, X_test, y_train, y_test = train_test_split(

    X,
    y,

    test_size=0.2,

    random_state=42,

    stratify=y
)

model = RandomForestClassifier(

    n_estimators=300,

    max_depth=10,

    min_samples_split=5,

    min_samples_leaf=2,

    random_state=42
)

print("\nTRAINING MODEL...\n")

model.fit(
    X_train,
    y_train
)

predictions = model.predict(
    X_test
)


accuracy = accuracy_score(
    y_test,
    predictions
)

print(f"\nMODEL ACCURACY: {accuracy * 100:.2f}%\n")


print("\nCLASSIFICATION REPORT:\n")

print(
    classification_report(
        y_test,
        predictions
    )
)


print("\nCONFUSION MATRIX:\n")

print(
    confusion_matrix(
        y_test,
        predictions
    )
)


joblib.dump(

    model,

    "../saved_model/heart_model.pkl"
)

print(
    "\nMODEL SAVED SUCCESSFULLY\n"
)


sample = [[

    63,     # age
    1,      # sex
    3,      # cp
    180,    # trestbps
    320,    # chol
    1,      # fbs
    2,      # restecg
    90,     # thalach
    1,      # exang
    4.5,    # oldpeak
    2,      # slope
    4,      # ca
    3       # thal
]]

sample_prediction = model.predict(
    sample
)[0]

sample_probability = model.predict_proba(
    sample
)[0][1]


print("\nHIGH RISK TEST CASE:\n")

print(
    "Prediction:",
    "High Risk"
    if sample_prediction == 1
    else "Low Risk"
)

print(
    f"Confidence: {sample_probability * 100:.2f}%"
)
