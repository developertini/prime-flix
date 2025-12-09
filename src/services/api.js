//URl da api: 90462b3b892ee26607ae7897f53b2cf3

//Base da API: https://api.themoviedb.org/3

import axios from "axios";

const api = axios.create({
    baseURL: "https://api.themoviedb.org/3"
});

export default api;