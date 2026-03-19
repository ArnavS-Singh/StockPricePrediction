package com.backend.StockPricePrediction.Services;


import jakarta.annotation.PostConstruct;
import org.springframework.stereotype.Service;

import java.io.BufferedReader;
import java.io.InputStreamReader;
import java.util.ArrayList;
import java.util.List;
import java.util.stream.Stream;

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

        String q = query.toLowerCase();

        List<String> startsWith = symbols.stream()
                .filter(sym -> sym.toLowerCase().startsWith(q))
                .toList();

        List<String> contains = symbols.stream()
                .filter(sym -> sym.toLowerCase().contains(q) && !sym.toLowerCase().startsWith(q))
                .toList();

        return Stream.concat(startsWith.stream(), contains.stream())
                .limit(10)
                .toList();
    }
}
