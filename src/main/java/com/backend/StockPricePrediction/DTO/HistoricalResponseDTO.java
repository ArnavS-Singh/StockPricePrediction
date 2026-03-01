package com.backend.StockPricePrediction.DTO;

import lombok.Data;

import java.util.List;

@Data
public class HistoricalResponseDTO {

    private String symbol;
    private List <HistoricalDataPointDTO> data;
}
