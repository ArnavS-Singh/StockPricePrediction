import axios from "axios";

const getHistorticalData = async (symbol) => {
    const res = await axios.get (
        `http://localhost:8080/historical/${symbol}`
    );
    return res.data;
}

export default getHistorticalData;