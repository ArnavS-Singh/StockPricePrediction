import PredictionCard from "./PredictionCard";

const PredictionResults = ({ predictions, clearPredictions }) => {
    if (!predictions.length) return null;

    return (
        <div className="mt-6 mb-8">
            <div className="flex justify-between items-center mb-6 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-4">
                <div>
                    <h2 className="text-xl font-semibold text-white"> Predictions</h2>
                    <p className="text-gray-300 text-sm">
                        {predictions.length} stocks analyzed
                    </p>
                </div>

                <button
                    onClick={clearPredictions}
                    className="bg-gray-700 hover:bg-gray-600 text-white px-4 py-2 rounded-lg"
                    disabled={predictions.length === 0}
                >
                Clear All
                </button>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {predictions.map((p, index) => (
                    <PredictionCard key={index} data={p} />
                ))}
            </div>
        </div>
    );
};

export default PredictionResults;