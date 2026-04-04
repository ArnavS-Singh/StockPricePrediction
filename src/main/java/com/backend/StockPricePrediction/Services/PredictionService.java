package com.backend.StockPricePrediction.Services;

import com.backend.StockPricePrediction.DTO.DashboardResponse;
import com.backend.StockPricePrediction.DTO.HistoricalResponse;
import com.backend.StockPricePrediction.DTO.MLPredictionResponse;
import com.backend.StockPricePrediction.External.MLClient;
import com.backend.StockPricePrediction.Model.Prediction;
import com.backend.StockPricePrediction.Repository.PredictionRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;

@Service
@RequiredArgsConstructor
public class PredictionService {

    private final MLClient mlClient;

    @Autowired
    private final PredictionRepository predictionRepository;

    public DashboardResponse predict(String symbol) {
        MLPredictionResponse mlPredictionResponse = mlClient.getPrediction(symbol);

        Double currentPrice = mlPredictionResponse.getActualClose();
        Double predictedPrice = mlPredictionResponse.getPredictedNextClose();

        Double change = predictedPrice - currentPrice;
        Double changePercent = (change / currentPrice) * 100;

        change = Math.round(change * 100.0) / 100.0;
        changePercent = Math.round(changePercent * 100.0) / 100.0;

        String confidence;
        double absPercent = Math.abs(changePercent);

        if (absPercent <= 1) {
            confidence = "High";
        } else if (absPercent <= 3) {
            confidence = "Medium";
        } else {
            confidence = "Low";
        }

        Prediction prediction = new Prediction();
        prediction.setStockSymbol(symbol.toUpperCase());
        prediction.setActualPrice(currentPrice);
        prediction.setPredictedPrice(predictedPrice);
        prediction.setPredictionDate(mlPredictionResponse.getPredictedDate());

        predictionRepository.save(prediction);

        DashboardResponse response = new DashboardResponse();
        response.setSymbol(symbol.toUpperCase());
        response.setCurrentPrice(currentPrice);
        response.setPredictedPrice(predictedPrice);
        response.setChange(change);
        response.setChangePercent(changePercent);
        response.setConfidence(confidence);
        response.setForecastHorizon("1 Day");
        response.setLastUpdated(LocalDateTime.now());

        return response;
    }

    public HistoricalResponse getHistorical(String symbol){
        return mlClient.getHistoricalData(symbol);
    }

}
