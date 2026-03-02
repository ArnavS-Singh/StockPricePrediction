package com.backend.StockPricePrediction.External;

import com.backend.StockPricePrediction.DTO.HistoricalResponseDTO;
import com.backend.StockPricePrediction.DTO.MLPredictionResponseDTO;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestTemplate;

@Component
public class MLClient {

    private final RestTemplate restTemplate;

    @Value("${ml.service.url}")
    private String mlServiceUrl;

    public MLClient(RestTemplate restTemplate) {
        this.restTemplate = restTemplate;
    }

    public MLPredictionResponseDTO getPrediction(String symbol) {

        var request = new java.util.HashMap<String, String>();
        request.put("symbol", symbol);

        return restTemplate.postForObject(
                mlServiceUrl + "/predict",
                request,
                MLPredictionResponseDTO.class
        );
    }

    public HistoricalResponseDTO getHistoricalData(String symbol) {
        String url = mlServiceUrl + "/historical/" + symbol;

        return restTemplate.getForObject(
                url,
                HistoricalResponseDTO.class
        );
    }
}
