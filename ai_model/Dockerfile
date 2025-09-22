FROM python:3.10

WORKDIR /app

COPY requirements.txt .
RUN pip install -r requirements.txt

COPY . .

RUN python train_model.py

CMD ["uvicorn", "app:app", "--host", "0.0.0.0", "--port", "8000"]
