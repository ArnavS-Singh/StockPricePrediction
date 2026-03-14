import React from "react";

const PredictionCard = ({ data }) => {

    const change = data.predictedPrice - data.actualPrice;
    const changePercent = ((change / data.actualPrice) * 100).toFixed(2);

    const isPositive = change >= 0;

    return (
        <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-6 text-white shadow-lg">
            <div className="flex justify-between items-center mb-4">

                <div>
                    <h3 className="text-lg font-semibold">{data.symbol}</h3>
                    <p className="text-sm text-gray-300">
                        Updated: {data.predictionDate}
                    </p>
                </div>

                <div className="bg-green-500/20 text-green-400 p-2 rounded-lg">
                📈
                </div>
            </div>

            <div className="mb-4">
                <p className="text-gray-400 text-sm">CURRENT PRICE</p>
                <p className="text-2xl font-bold">
                ₹{data.actualPrice}
                </p>
            </div>

            <div className="mb-4">
                <p className="text-gray-400 text-sm">AI PREDICTION</p>
                <p className="text-xl font-semibold">
                ₹{data.predictedPrice}
                </p>
            </div>

            <div className="flex justify-between mb-4">

                <div>
                    <p className="text-gray-400 text-sm"> CHANGE </p>
                    <p className={`font-semibold ${isPositive ? "text-green-400" : "text-red-400"}`}>
                        ₹{change.toFixed(2)}
                    </p>
                </div>

                <div>
                    <p className="text-gray-400 text-sm"> CHANGE % </p>
                    <p className={`font-semibold ${isPositive ? "text-green-400" : "text-red-400"}`}>
                        {changePercent}%
                    </p>
                </div>
            </div>

            <div className="flex justify-between text-sm text-gray-400 border-t border-gray-700 pt-3">

                <span>• Confidence: {data.confidenceLevel}</span>
                <span>• 1 day forecast</span>
            </div>
        </div>
    );
};

export default PredictionCard