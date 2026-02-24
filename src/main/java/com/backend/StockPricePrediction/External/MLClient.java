package com.backend.StockPricePrediction.External;

import com.backend.StockPricePrediction.DTO.MLPredictionResponseDTO;
import org.springframework.web.client.RestTemplate;

public class MLClient {

    private final RestTemplate restTemplate;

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
}
