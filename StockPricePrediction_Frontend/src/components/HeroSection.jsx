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
        <div className="min-h-screen bg-linear-to-br from-indigo-900 via-blue-900
            to-purple-900 flex items-center justify-center px-4" >
            
            <div className="bg-white/10 backdrop-blur-md border border-white/20 
                shadow-xl rounded-2xl p-10 max-w-3xl w-full text-center">

                <h1 className="text-4xl font-bold text-white mb-3"> Predict Stock Prices </h1>
                
                <p className="text-gray-300 mb-8">
                    Get next-day stock price predictions powered by machine learning.
                </p>

                <div className="flex gap-3 justify-center mb-8">
                    <input 
                        type="text"
                        placeholder="Enter Stock Symbol (e.g. INFY)"
                        value={symbol}
                        onChange={ (e) => {setSymbol(e.target.value.toUpperCase()) }}
                        onKeyDown={handleKeyDown}
                        className="flex-1 px-4 py-3 rounded-lg bg-gray-800 border border-gray-600 
                            text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />

                    <button 
                        onClick={onPredict} 
                        disabled={loading}
                        className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold transition"
                    >
                        {loading ? "Predicting..." : "Predict"}
                    </button>
                </div>
                <div>
                    <p className="text-gray-300 mb-4"> Popular Symbols </p>

                    <div className="grid grid-cols-3 gap-4">
                        
                        {popularSymbols.map((sym) => (
                            <button
                                key={sym}
                                onClick={() => setSymbol(sym)}
                                className="bg-gray-800 hover:bg-gray-700 text-white py-3 rounded-lg transition"
                            >
                                {sym}
                            </button>
                        
                        ))}

                    </div>
                </div>
            </div>
        </div>
    )
}

export default HeroSection;