from fastapi import FastAPI, HTTPException, Path
from pydantic import BaseModel
import tensorflow as tf
import numpy as np
import joblib
import pandas as pd
import ta
from datetime import datetime, timedelta
from jugaad_data.nse import stock_df

app = FastAPI(title="Indian Stock Price Prediction API")

model = tf.keras.models.load_model("stock_model.h5", compile=False)
scaler = joblib.load("scaler.save")

HISTORY_YEARS = 10
BUFFER_DAYS = 120   

class PredictionRequest(BaseModel):
    symbol: str

def fetch_stock_data(symbol):

    end_date = datetime.today().date()
    start_date = end_date - timedelta(days=365 * HISTORY_YEARS)

    df = stock_df(
        symbol=symbol.upper(),
        from_date=start_date,
        to_date=end_date,
        series="EQ"
    )

    if df.empty:
        raise ValueError("Invalid NSE stock symbol")

    df["DATE"] = pd.to_datetime(df["DATE"])
    df.set_index("DATE", inplace=True)
    df.sort_index(inplace=True)

    df = df.rename(columns={
        "OPEN": "Open",
        "HIGH": "High",
        "LOW": "Low",
        "CLOSE": "Close",
        "VOLUME": "Volume"
    })

    df = df[["Open", "High", "Low", "Close", "Volume"]]

    return df

def add_indicators(df):

    close = df['Close'].squeeze()

    df['MA_10'] = close.rolling(window=10).mean()
    df['EMA_20'] = close.ewm(span=20, adjust=False).mean()
    df['RSI'] = ta.momentum.RSIIndicator(close, window=14).rsi()
    df['MACD'] = ta.trend.MACD(close).macd()
    df['Price_Change'] = close.pct_change()

    df.dropna(inplace=True)

    return df

def prepare_sequences(df):

    feature_columns = [
        'Open', 'High', 'Low', 'Close', 'Volume',
        'MA_10', 'EMA_20', 'RSI', 'MACD', 'Price_Change'
    ]

    if len(df) < BUFFER_DAYS:
        raise ValueError("Not enough historical data")

    recent_data = df.tail(BUFFER_DAYS)

    X_data = recent_data[feature_columns]

    scaled_data = scaler.transform(X_data)

    X_1 = scaled_data[-1:].reshape(1, 1, 10)
    X_3 = scaled_data[-3:].reshape(1, 3, 10)
    X_5 = scaled_data[-5:].reshape(1, 5, 10)

    return X_1, X_3, X_5

@app.get("/")
def home():
    return {"status": "Indian Stock ML API Running 🚀"}

@app.post("/predict")
def predict_stock(request: PredictionRequest):

    symbol = request.symbol

    try:
        df = fetch_stock_data(symbol)
        df = add_indicators(df)
        X_1, X_3, X_5 = prepare_sequences(df)
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))

    actual_close = float(df['Close'].iloc[-1])
    actual_date = df.index[-1].strftime("%Y-%m-%d")

    pred_scaled = model.predict([X_1, X_3, X_5], verbose=0)

    dummy = np.zeros((1, scaler.n_features_in_))
    dummy[0, 3] = pred_scaled[0][0]  
    predicted_close = float(scaler.inverse_transform(dummy)[0, 3])

    predicted_date = (df.index[-1] + pd.tseries.offsets.BDay(1)).strftime("%Y-%m-%d")

    return {
        "symbol": symbol.upper(),
        "actual_close": actual_close,
        "predicted_next_close": predicted_close,
        "actual_date": actual_date,
        "predicted_date": predicted_date
    }

@app.get("/historical/{symbol}")
def get_historical_data(symbol: str = Path(..., description="NSE stock symbol")):

    try:
        df = fetch_stock_data(symbol)
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))

    if len(df) < 180:
        raise HTTPException(status_code=400, detail="Not enough historical data")

    last_180 = df.tail(180)

    historical_data = []

    for index, row in last_180.iterrows():
        historical_data.append({
            "date": index.strftime("%Y-%m-%d"),
            "open": float(row["Open"]),
            "high": float(row["High"]),
            "low": float(row["Low"]),
            "close": float(row["Close"])
        })

    return {
        "symbol": symbol.upper(),
        "data": historical_data
    }
