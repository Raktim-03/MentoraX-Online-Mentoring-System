import axios from "axios";
const API = axios.create({
    baseURL : "http://localhost:5000/api"
})

//sends the jwt token with every request if it exists in local storage
API.interceptors.request.use((req)=>{
    const token = localStorage.getItem("token");
    if(token){
        req.headers.Authorization = `Bearer ${token}`;
    }
    return req;
})

export default API;