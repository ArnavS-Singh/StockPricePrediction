import axios from "axios";

export const searchStocks = async (query) => {
    const response = await axios.get(
        `http://localhost:8080/search?query=${query}`
    );
    return response.data;
};