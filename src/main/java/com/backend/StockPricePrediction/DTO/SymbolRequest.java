package com.backend.StockPricePrediction.DTO;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import lombok.Data;

@Data
public class SymbolRequest {

    @NotBlank(message = "Stock Symbol cannot be empty")
    @Pattern(
            regexp = "^[A-Za-z]{2,10}$",
            message = "Stock Symbol must contain only alphabets"
    )
    private String symbol;
}
