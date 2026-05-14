package com.backend.StockPricePrediction.Repository;

import com.backend.StockPricePrediction.Model.Prediction;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface PredictionRepository extends JpaRepository<Prediction, Long> {
}
