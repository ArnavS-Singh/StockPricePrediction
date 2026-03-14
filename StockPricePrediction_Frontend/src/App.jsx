import { useState } from 'react'
import './App.css'
import HeroSection from './components/HeroSection';

function App() {

  const [symbol, setSymbol] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  
  return (
    <>
      <HeroSection />
    </>
  )
}

export default App
