from fastapi import FastAPI
from pydantic import BaseModel
import pickle

with open("sentiment_model.pkl", "rb") as f:
    model, vectorizer = pickle.load(f)

app = FastAPI()

class InputText(BaseModel):
    text: str

@app.post("/predict")
def predict_sentiment(data: InputText):
    X = vectorizer.transform([data.text])
    prediction = model.predict(X)[0]
    sentiment = "Positive" if prediction == 1 else "Negative"
    return {"sentiment": sentiment}
