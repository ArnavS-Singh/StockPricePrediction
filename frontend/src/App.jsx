import { useState } from 'react'
import './index.css'
import HeroSection from './components/HeroSection';
import PredictionResults from './components/PredictionResults';
import NavBar from './components/Navbar';
import { BrowserRouter, Routes, Route } from "react-router-dom"
import HistoricalDataPage from './pages/HistoricalDataPage';
import PredictPage from './pages/PredictPage';
import { predictPrice } from './services/predictService'

function App() {
  
  const [symbol, setSymbol] = useState("");
  const [predictions, setPredictions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const onPredict = async (inputSymbol) => {
    const finalSymbol = inputSymbol || symbol;

    if (!finalSymbol || finalSymbol.trim() === "") return;

    setLoading(true);

    try {
      const data = await predictPrice(symbol);
      setPredictions(prev => [...prev, data]);
    } 
    catch (err) {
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
        
        <div className='max-w-6xl mx-auto px-4 py-10' > 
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
            
            <Route path="/historical" element={<HistoricalDataPage />} />

          </Routes>

        </div>
      </div>
    </BrowserRouter>
  )
}

export default App
