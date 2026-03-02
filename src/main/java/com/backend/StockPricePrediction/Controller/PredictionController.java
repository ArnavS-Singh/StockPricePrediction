package com.backend.StockPricePrediction.Controller;

import com.backend.StockPricePrediction.DTO.DashboardResponseDTO;
import com.backend.StockPricePrediction.DTO.HistoricalResponseDTO;
import com.backend.StockPricePrediction.DTO.SymbolRequest;
import com.backend.StockPricePrediction.Services.PredictionService;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/")
@RequiredArgsConstructor
public class PredictionController {

    @Autowired
    private final PredictionService predictionService;

    @PostMapping("/predict")
    public DashboardResponseDTO predict(@RequestBody SymbolRequest request){
        return predictionService.predict(request.getSymbol());
    }

    @GetMapping("/historical/{symbol}")
    public HistoricalResponseDTO getHistorical(@PathVariable String symbol){
        return predictionService.getHistorical(symbol);
    }
}
