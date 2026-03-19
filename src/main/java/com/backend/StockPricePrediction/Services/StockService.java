package com.backend.StockPricePrediction.Services;


import jakarta.annotation.PostConstruct;
import org.springframework.stereotype.Service;

import java.io.BufferedReader;
import java.io.InputStreamReader;
import java.util.ArrayList;
import java.util.List;

@Service
public class StockService {

    private List<String> symbols = new ArrayList<>();

    @PostConstruct
    public void loadSymbols() {
        try {
            BufferedReader reader = new BufferedReader(
                    new InputStreamReader(
                            getClass().getResourceAsStream("/data/nse_stocks.csv")
                    )
            );

            reader.lines()
                    .skip(1) // skip header
                    .forEach(line -> {
                        String symbol = line.split(",")[0];
                        symbols.add(symbol);
                    });

        }

        catch (Exception e) {
            e.printStackTrace();
        }
    }

    public List<String> search(String query) {

        if (query == null || query.trim().isEmpty()){
            return List.of();
        }

        return symbols.stream()
                .filter(sym -> sym.toLowerCase().contains(query.toLowerCase()))
                .limit(10)
                .toList();
    }
}
