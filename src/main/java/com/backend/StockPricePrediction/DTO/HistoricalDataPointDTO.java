package com.backend.StockPricePrediction.DTO;

import lombok.Data;

import java.time.LocalDate;

@Data
public class HistoricalDataPointDTO {
     private LocalDate date;
     private Double open;
     private Double high;
     private Double low;
     private Double close;
}
