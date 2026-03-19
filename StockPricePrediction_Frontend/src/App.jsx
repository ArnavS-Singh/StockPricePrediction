import { useState } from 'react'
import './index.css'
import HeroSection from './components/HeroSection';
import PredictionResults from './components/PredictionResults';
import NavBar from './components/Navbar';
import { BrowserRouter, Routes, Route } from "react-router-dom"
import HistoricalDataPage from './pages/HistoricalDataPage';
import PredictPage from './pages/PredictPage';

function App() {
  
  const [symbol, setSymbol] = useState("");
  const [predictions, setPredictions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const onPredict = async () => {
    if (!symbol) return;

    setLoading(true);
    setError(null);

    try {
      const data = await predictPrice(symbol);
      setPredictions(prev => [...prev, data]);
    } 
    catch (err) {
      setError("Prediction failed");
      console.error(err);
    }

    setLoading(false);
  };

  const clearPredictions = () => {
    setPredictions([]);
  };

  return (
    <BrowserRouter>
      <div className='w-full bg-linear-to-br from-indigo-900 via-blue-900 to-purple-900 min-h-screen'>
        <NavBar />

        <Routes>
          
          <Route 
              path="/" 
              element={<PredictPage 
                          symbol={symbol}
                          setSymbol={setSymbol}
                          onPredict={onPredict}
                          loading={loading}
                          predictions={predictions}
                          clearPredictions={clearPredictions} 
                        />
                      } 
          />

          <Route 
              path="/predict" 
              element={<PredictPage 
                          symbol={symbol}
                          setSymbol={setSymbol}
                          onPredict={onPredict}
                          loading={loading}
                          predictions={predictions}
                          clearPredictions={clearPredictions} 
                        />
                      } 
          />
          
          <Route path="/" element={<HistoricalDataPage />} />

        </Routes>
      
      </div>

    </BrowserRouter>
  )
}

export default App
