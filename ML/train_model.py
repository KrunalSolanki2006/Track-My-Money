import pandas as pd
import pandas as pd

from sklearn.model_selection import train_test_split
from sklearn.preprocessing import LabelEncoder
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression

import joblib

from sklearn.metrics import (
    accuracy_score,
    precision_score,
    recall_score,
    f1_score,

)


data = pd.read_csv("Cleaned_Expense_Dataset.csv")

data["Description"] = (data["Description"].str.lower().str.strip())

# Converting Description -> numbers
# Converting Cetegory -> labels

from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.preprocessing import LabelEncoder


label_encoder = LabelEncoder()
y = label_encoder.fit_transform(data["Category"])

X_train_text, X_test_text, y_train, y_test = train_test_split(data["Description"],y,
    test_size=0.2,random_state=42,stratify=y)

vectorizer = TfidfVectorizer(
    lowercase=True,
    ngram_range=(1, 2),
    min_df=2,
    max_df=0.95,
    sublinear_tf=True
)

X_train = vectorizer.fit_transform(X_train_text)

X_test = vectorizer.transform(X_test_text)

model = LogisticRegression(max_iter=5000)

model.fit(X_train, y_train)

train_pred = model.predict(X_train)

test_pred = model.predict(X_test)

print("========== TRAINING ==========")

print("Accuracy :", accuracy_score(y_train, train_pred)*100)

print("Precision:", precision_score(y_train, train_pred, average="macro")*100)

print("Recall   :", recall_score(y_train, train_pred, average="macro")*100)

print("F1 Score :", f1_score(y_train, train_pred, average="macro")*100)

print("\n========== TESTING ==========")

print("Accuracy :", accuracy_score(y_test, test_pred)*100)

print("Precision:", precision_score(y_test, test_pred, average="macro")*100)

print("Recall   :", recall_score(y_test, test_pred, average="macro")*100)

print("F1 Score :", f1_score(y_test, test_pred, average="macro")*100)


joblib.dump(model, "expense_classifier.pkl")
joblib.dump(vectorizer, "tfidf_vectorizer.pkl")
joblib.dump(label_encoder, "label_encoder.pkl")