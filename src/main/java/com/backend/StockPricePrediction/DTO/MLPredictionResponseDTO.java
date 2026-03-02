package com.backend.StockPricePrediction.DTO;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.Data;

import java.time.LocalDate;

@Data
public class MLPredictionResponseDTO {

    private String symbol;

    @JsonProperty("actual_close")
    private Double actualClose;

    @JsonProperty("predicted_next_close")
    private Double predictedNextClose;

    @JsonProperty("actual_date")
    private LocalDate actualDate;

    @JsonProperty("predicted_date")
    private LocalDate predictedDate;
}
