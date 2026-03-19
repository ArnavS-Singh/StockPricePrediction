import axios from "axios";

const api = axios.create({
    baseURL: "http://localhost:8080",
    headers: {
        "Content-Type": "application/json", 
    },
});

export const predictPrice = async (symbol) => {

    const res = await api.post("/predict", {
        symbol: symbol
    });
    
    const transformed = {
        symbol: res.data.symbol,
        actualPrice: res.data.currentPrice,
        predictedPrice: res.data.predictedPrice,
        predictionDate: res.data.lastUpdated,
        change: res.data.change,
        changePercent: res.data.changePercent,
        confidence: res.data.confidence,
        forecastHorizon: res.data.forecastHorizon
    };
    
    console.log("Transformed Response:", transformed);
    return transformed;
}

export default predictPrice;