import { useState } from 'react'
import './App.css'
import HeroSection from './components/HeroSection';
import PredictionResults from './components/PredictionResults';
import { predictPrice } from './services/predictService';

function App() {

  const [symbol, setSymbol] = useState("");
  const [predictions, setPredictions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const onPredict = async () => {
    if (!symbol)
      return;
    
    setLoading(true);
    setError(null);

    try{
      const data = await predictPrice(symbol);
      setPredictions( (prev) => [...prev, data]);
    }
    catch (err){
      setError("Prediction failed")
      console.error(err);
    }

    setLoading(false);

  };

  const clearPredictions = () => {
    setPredictions([]);
  }
  
  return (
    <>
      <HeroSection 
        symbol={symbol}
        setSymbol={setSymbol}
        onPredict={onPredict}
        loading={loading}
      />

      <PredictionResults 
        predictions={predictions}
        clearPredictions={clearPredictions}
      />

    </>
  )
}

export default App
