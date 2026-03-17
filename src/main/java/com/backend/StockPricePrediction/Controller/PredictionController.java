package com.backend.StockPricePrediction.Controller;

import com.backend.StockPricePrediction.DTO.DashboardResponseDTO;
import com.backend.StockPricePrediction.DTO.HistoricalResponseDTO;
import com.backend.StockPricePrediction.DTO.SymbolRequest;
import com.backend.StockPricePrediction.Services.PredictionService;
import com.backend.StockPricePrediction.Services.StockService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:5173")
public class PredictionController {

    @Autowired
    private final PredictionService predictionService;
    private final StockService stockService;

    @PostMapping("/predict")
    public DashboardResponseDTO predict(@Valid @RequestBody SymbolRequest request){
        return predictionService.predict(request.getSymbol());
    }

    @GetMapping("/historical/{symbol}")
    public HistoricalResponseDTO getHistorical(@PathVariable String symbol){
        return predictionService.getHistorical(symbol);
    }

    @GetMapping("/search")
    public List<String> searchStocks(@RequestParam String query){
        return stockService.search(query);
    }
}
