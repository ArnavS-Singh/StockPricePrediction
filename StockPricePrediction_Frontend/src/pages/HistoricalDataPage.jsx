import { useEffect, useRef, useState } from "react";
import getHistoricalData from "../services/historicalService";
import { createChart, CandlestickSeries } from "lightweight-charts";
import { searchStocks } from "../services/searchService";

function HistoricalDataPage() {

    const [symbol, setSymbol] = useState("");
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(false);
    
    const [suggestions, setSuggestions] = useState([]);
    const [showDropdown, setShowDropdown] = useState(false);
    const [highlightIndex, setHighlightIndex] = useState(-1);

    const itemRefs = useRef([]);
    const chartContainerRef = useRef();

    const handleSearch = async (value) => {
        setSymbol(value.toUpperCase());
        setHighlightIndex(-1);

        if (!value){
            setSuggestions([]);
            return;
        }

        try {
            const results = await searchStocks(value);
            setSuggestions(results);
            setShowDropdown(true)
        } 
        catch (err) {
            console.error(err);    
        }
    }

    const handleKeyDown = (e) => {
        
        if (e.key === "ArrowDown"){
            e.preventDefault();
            setShowDropdown(true);

            setHighlightIndex( (prev) => 
                prev < suggestions.length - 1 ? prev + 1 : prev);
        }

        else if (e.key === "ArrowUp") {
            e.preventDefault();
            setShowDropdown(true);

            setHighlightIndex( (prev) =>
                prev > 0 ? prev - 1 : 0 );
        }
        
        else if (e.key === "Enter"){
            e.preventDefault();

            if (highlightIndex >= 0) {
                const selected = suggestions[highlightIndex];
                setSymbol(selected);
            }

            setShowDropdown(false);
            handleFetch();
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

    const handleFetch = async () => {
        if (!symbol) return;
        setLoading(true);

        try {
        const res = await getHistoricalData(symbol);
        const rawData = res.data || res.historicalData || res;

        const formatted = rawData.map(item => ({
            time: item.date,
            open: item.open,
            high: item.high,
            low: item.low,
            close: item.close
        }));
        
        setData(formatted);
        } catch (err) {
        console.error(err);
        }
        setLoading(false);
    };

    useEffect(() => {

        if (data.length === 0) return;

        const chart = createChart(chartContainerRef.current, {
        height: 400,
        layout: {
            background: { color: "transparent" },
            textColor: "#D1D5DB"
        },
        grid: {
            vertLines: { color: "rgba(255,255,255,0.05)" },
            horzLines: { color: "rgba(255,255,255,0.05)" }
        }
        });

        const candleSeries = chart.addSeries(CandlestickSeries, {
        upColor: "#22c55e",
        downColor: "#ef4444",
        borderVisible: false,
        wickUpColor: "#22c55e",
        wickDownColor: "#ef4444"
        });

        candleSeries.setData(data);
        chart.timeScale().fitContent();
        return () => chart.remove();

    }, [data]);

    return (
        <div className="max-w-6xl mx-auto px-4 py-10 text-white">

            <h1 className="text-3xl font-bold mb-6 text-center">
                Candlestick Chart
            </h1>

            <div className="flex justify-center gap-3 mb-8">
                <div className="relative w-80">

                    <input
                        type="text"
                        placeholder="Enter Symbol (e.g. INFY)"
                        value={symbol}
                        onChange={(e) => handleSearch(e.target.value.toUpperCase())}
                        onKeyDown={handleKeyDown}
                        className="px-4 py-3 rounded-lg bg-gray-800 border border-gray-600 text-white w-80"
                    />

                    {showDropdown && suggestions.length > 0 && (
                        <diV className="absolute top-full left-0 w-full bg-gray-800 border border-gray-600 
                            rounded-lg mt-2 max-h-60 overflow-y-auto z-50">
                            
                            {suggestions.map((sym, index) => (
                                <div
                                    key={sym}
                                    ref={ (el) => ( itemRefs.current[index] = el )}
                                    onClick={() => {
                                        setSymbol(sym)
                                        setShowDropdown(false)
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
                        </diV>
                    )}
                </div>

                <button
                    onClick={handleFetch}
                    className="px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-lg"
                >
                {loading ? "Loading..." : "Load Data"}
                </button>

            </div>

            {data.length > 0 && (
                <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6">

                    <h2 className="text-xl font-semibold mb-4">
                        {symbol}
                    </h2>

                    <div ref={chartContainerRef} />
                </div>
            )}
        </div>
    );
}

export default HistoricalDataPage;