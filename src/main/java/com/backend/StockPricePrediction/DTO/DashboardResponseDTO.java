package com.backend.StockPricePrediction.DTO;

import com.fasterxml.jackson.annotation.JsonFormat;
import lombok.Data;

import java.time.LocalDateTime;

@Data
public class DashboardResponseDTO {
    private String symbol;
    private Double currentPrice;
    private Double predictedPrice;
    private Double change;
    private Double changePercent;
    private String confidence;
    private String forecastHorizon;

    @JsonFormat(pattern = "yyyy-MM-dd")
    private LocalDateTime lastUpdated;
}
