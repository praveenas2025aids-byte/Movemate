import axios from "axios"
const API = axios.create({
    //baseURL:"https://movemate-efex.vercel.app",
    baseURL:"http://localhost:5000"
})
export default API; 