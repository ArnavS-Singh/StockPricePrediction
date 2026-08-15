# Stock Price Prediction

A full-stack web application that predicts the next trading day's closing price for any NSE-listed stock using a multi-input CNN-LSTM model. The app provides real-time predictions and enables the users to view historical data.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React, Vite |
| Backend | Java, Spring Boot |
| ML Service | Python, FastAPI, TensorFlow/Keras |
| Data Source | Yahoo Finance |

---

## Architecture

```
┌─────────────────────┐
│    React Frontend   │
└────────┬────────────┘
         │ HTTP
┌────────▼────────────┐
│ Spring Boot Backend │
└────────┬────────────┘
         │ HTTP
┌────────▼────────────┐
│  FastAPI ML Service │
└────────┬────────────┘
         │
┌────────▼────────────┐
│  Yahoo Finance API  │
└─────────────────────┘
```

---

## Features

- Search any NSE-listed stock by symbol
- Next-day closing price prediction using a multi-input CNN-LSTM model
- Viewing historical stock price data

---

## Project Structure

```
StockPricePrediction/
├── frontend/
│   ├── public/
│   └── src/
│       ├── components/        
│       ├── pages/             
│       ├── services/          
│       ├── App.jsx
│       └── main.jsx
├── backend/
│   └── src/main/java/com/backend/StockPricePrediction/
│       ├── Controller/        
│       ├── Services/          
│       ├── Repository/        
│       ├── Model/             
│       ├── DTO/               
│       ├── Config/            
│       ├── Exception/         
│       └── External/
└── ml-service/
    ├── app.py
    ├── requirements.txt
    ├── scaler.save
    └── stock_model.h5     
```

---

## Getting Started

### 1. ML Service

```bash
pip install -r requirements.txt
uvicorn app:app --reload
```

> Ensure `stock_model.h5` and `scaler.save` are in the ML service directory before starting.

### 2. Backend

```bash
cd backend
cp application.properties.example src/main/resources/application.properties
./mvnw spring-boot:run
```

### 3. Frontend

```bash
cd frontend
npm install
npm run dev
```

---

## API Reference

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/predict` | Returns next-day predicted closing price |
| `GET` | `/historical/{symbol}` | Returns historical stock price data |

---

