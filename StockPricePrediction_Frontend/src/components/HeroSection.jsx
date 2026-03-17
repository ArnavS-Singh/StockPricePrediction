import React from "react";
import { searchStocks } from "../services/searchService";
import { useState } from "react";

const popularSymbols = [
    "RELIANCE",
    "INFY",
    "MRF",
    "HDFCBANK",
    "ICICIBANK",
    "SBIN"
];

function HeroSection({ symbol, setSymbol, onPredict, loading }) {

    const [suggestions, setSuggestions] = useState([]);

    const handleKeyDown = (e) => {
        if (e.key === "Enter"){
            onPredict();
        }
    };

    const handleChange = async (e) => {
        const value = e.target.value.toUpperCase();
        setSymbol(value);

        if (value.length > 1){
            try {
                const results = await searchStocks(value);
                setSuggestions(results)
            }
            catch(err) {
                console.error(err);
            }
        }
        else {
            setSuggestions([])
        }
    };

    return (
        <div className="flex items-center justify-center px-4 py-20">
            
            <div className="bg-white/10 backdrop-blur-md border border-white/20 
                shadow-xl rounded-2xl p-10 max-w-3xl w-full text-center">

                <h1 className="text-4xl font-bold text-white mb-3"> Predict Stock Prices </h1>
                
                <p className="text-gray-300 mb-8">
                    Get next-day stock price predictions powered by machine learning.
                </p>

                <div className="flex gap-3 justify-center mb-8">
                    <div className="relative flex-1">
                        <input 
                            type="text"
                            placeholder="Enter Stock Symbol (e.g. INFY)"
                            value={symbol}
                            onChange={handleChange}
                            onKeyDown={handleKeyDown}
                            className="w-full px-4 py-3 rounded-lg bg-gray-800 border border-gray-600 
                                text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                            
                        />

                        {suggestions.length > 0 && (
                            <div className="absolute w-full bg-gray-800 border border-gray-600 rounded-lg mt-1 text-left z-10">
                                {suggestions.map((sym) => (
                                    <div 
                                        key={sym}
                                        onClick={() => {
                                            setSymbol(sym)
                                            setSuggestions([])
                                        }}
                                        className="px-4 py-2 hover:bg-gray-700 cursor-pointer text-white"
                                    >
                                        {sym}
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    <button 
                        onClick={() => {
                            onPredict();
                            setSuggestions([]);
                        }} 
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