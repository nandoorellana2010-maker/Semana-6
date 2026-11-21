import axios from "axios";

const api = axios.create({
    baseURL: 'https://cw2kjz58-5000.use2.devtunnels.ms'
})

export default api;