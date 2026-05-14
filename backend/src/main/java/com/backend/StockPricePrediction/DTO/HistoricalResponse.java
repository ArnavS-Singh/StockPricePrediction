package com.backend.StockPricePrediction.DTO;

import lombok.Data;

import java.util.List;

@Data
public class HistoricalResponse {

    private String symbol;
    private List <HistoricalDataPoint> data;
}
