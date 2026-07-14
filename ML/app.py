from flask import Flask, request, jsonify
from flask_cors import CORS
import joblib

app = Flask(__name__)
CORS(app)

model = joblib.load("expense_classifier.pkl")
vectorizer = joblib.load("tfidf_vectorizer.pkl")
label_encoder = joblib.load("label_encoder.pkl")

@app.route("/predict", methods=["POST"])
def predict():

    data = request.get_json()

    description = data["description"]

    vector = vectorizer.transform([description.lower()])

    prediction = model.predict(vector)

    category = label_encoder.inverse_transform(prediction)

    return jsonify({
        "category": category[0]
    })

if __name__ == "__main__":
    app.run(debug=True)