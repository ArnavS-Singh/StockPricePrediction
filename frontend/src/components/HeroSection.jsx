import React from "react";
import { searchStocks } from "../services/searchService";
import { useState, useRef, useEffect } from "react";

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
    const [highlightIndex, setHighlightIndex] = useState(-1);

    const itemRefs = useRef([]);
    const dropdownRef = useRef();
    const latestQueryRef = useRef("");

    const handleKeyDown = (e) => {
        
        if (e.key === "ArrowDown"){
            e.preventDefault();

            setHighlightIndex( (prev) => 
                prev < suggestions.length - 1 ? prev + 1 : prev);
        }

        else if (e.key === "ArrowUp") {
            e.preventDefault();

            setHighlightIndex( (prev) =>
                prev > 0 ? prev - 1 : 0 );
        }
        
        else if (e.key === "Enter"){
            e.preventDefault();

            if (highlightIndex >= 0) {
                const selected = suggestions[highlightIndex];
                setSymbol(selected);
                onPredict(selected);
            }
            else{
                onPredict(symbol);
            }
        }
    };

    useEffect(() => {
            if (highlightIndex >= 0 && itemRefs.current[highlightIndex]) {
                itemRefs.current[highlightIndex].scrollIntoView({
                block: "nearest",
                behavior: "smooth"
            });
        }
    }, [highlightIndex]);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setSuggestions([]);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);

        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    const handleChange = async (e) => {
        const value = e.target.value.toUpperCase();
        setSymbol(value);
        setHighlightIndex(-1);

        if (!value || value.trim() === ""){
            setSuggestions([]);
            return;
        }

        latestQueryRef.current = value;

        
        try {
            const results = await searchStocks(value);
            
            if (latestQueryRef.current === value){
                setSuggestions(results);
            }
        }
        catch(err) {
            console.error(err);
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
                    <div ref={dropdownRef} className="relative flex-1">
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
                            
                            <div className="absolute w-full bg-gray-800 border border-gray-600 rounded-lg mt-1 text-left z-10 
                                max-h-60 overflow-y-auto">

                                {suggestions.map((sym, index) => (
                                    <div 
                                        key={sym}
                                        ref={(el) => (itemRefs.current[index] = el)}
                                        onClick={() => {
                                            setSymbol(sym)
                                            setSuggestions([])
                                            onPredict();
                                        }}
                                        className={`px-4 py-2 cursor-pointer ${
                                            index === highlightIndex
                                            ? "bg-blue-600 text-white"
                                            : "hover:bg-gray-700 text-white"
                                        }`}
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