import axios from "axios";

export const axiosInstance = axios.create(
    {
        baseURL: "http://esp32.local/api"
    }
);