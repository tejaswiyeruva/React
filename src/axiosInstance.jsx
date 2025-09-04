import axios from "axios";
const api = axios.create({
    baseURL: "https://jsonplaceholder.typicode.com",
//     headers: {"Content-type": "application/json"}
 })

//to attach token dynamically

// api.interceptors.request.use((config) => {
//     const tokem = "sample123token";
//     if(token) {
//         config.headers.Autherization = `Bearer ${token}`;
//     }
//     return config;
// })

export default api;