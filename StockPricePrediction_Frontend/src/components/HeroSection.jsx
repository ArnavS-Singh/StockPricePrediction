import React from "react";

const popularSymbols = [
    "RELIANCE",
    "INFY",
    "MRF",
    "HDFCBANK",
    "ICICIBANK",
    "SBIN"
];

function HeroSection({ symbol, setSymbol, onPredict, loading }) {

    const handleKeyDown = (e) => {
        if (e.key === "Enter"){
            onPredict();
        }
    };

    return (
        <div className="max-w-3xl w-full text-center bg-white/10 backdrop-blur-md border
            border-white/20 shadow-lg rounded-2xl p-8" >
            
            <h1 className="text-3xl font-bold text-white mb-2"> Predict Stock Prices </h1>
            
            <p className="text-gray-300 mb-6">
                Get next-day stock price predictions powered by machine learning.
            </p>

            <div className="flex gap-2 justify-center mb-6">
                <input 
                    type="text"
                    placeholder="Enter Stock Symbol (e.g. INFY)"
                    value={symbol}
                    onChange={ (e) => {setSymbol(e.target.value.toUpperCase()) }}
                    onKeyDown={handleKeyDown}
                    className="px-4 py-2 rounded-lg border border-gray-300 w-64 focus:outline-none"
                />

                <button 
                    onClick={onPredict} 
                    disabled={loading}
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg
                        hover:bg-blue-700 disabled:opacity-50"
                >
                    {loading ? "Predicting..." : Predict}
                </button>
            </div>
            <div>
                <p className="text-gray-300 mb-3"> Popular Symbols </p>

                <div className="grid grid-cols-3 gap-3">
                    
                    {popularSymbols.map((sym) => (
                        <button
                            key={sym}
                            onClick={() => setSymbol(sym)}
                            className="bg-gray-800 text-white py-2 rounded-lg hover:bg-gray-700"
                        >
                            {sym}
                        </button>
                    
                    ))}

                </div>
            </div>
        
        </div>
    )
}

export default HeroSection;