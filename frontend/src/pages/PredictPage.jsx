import HeroSection from "../components/HeroSection";
import PredictionResults from "../components/PredictionResults";

function PredictPage({
    symbol,
    setSymbol,
    onPredict,
    loading,
    predictions,
    clearPredictions
}) {

    return (
        <>
            <HeroSection 
                symbol={symbol}
                setSymbol={setSymbol}
                onPredict={onPredict}
                loading={loading}
            />

            <PredictionResults 
                predictions={predictions}
                clearPredictions={clearPredictions}
            />
        </>
    )
}

export default PredictPage;