package com.backend.StockPricePrediction.Model;

import jakarta.persistence.*;
import lombok.Data;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@Data
@Table(name = "predictions")
public class Prediction {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String stockSymbol;
    private Double actualPrice;
    private Double predictedPrice;
    private LocalDate predictionDate;
    private LocalDateTime createdAt;
}
