import axios from "axios";
import { getAccessToken, setAccessToken } from "./accessToken";

export const dictionaryClient = axios.create({
  baseURL: "https://api.dictionaryapi.dev/api/v2/entries/en",
  timeout: 5000,
});

export const englishCardsApiClient = axios.create({
  baseURL: "/api",
  headers: {
    "Content-Type": "application/json",
  },
  withCredentials: true,
  timeout: 5000,
});

englishCardsApiClient.interceptors.request.use(
  (config) => {
    const token = getAccessToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error),
);

englishCardsApiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    if (error.response?.status === 401 && !originalRequest._retry && !originalRequest.url.includes('/login')) {
      originalRequest._retry = true;

      if (originalRequest.url === "/auth/refresh") {
        setAccessToken(null);
        return Promise.reject(error);
      }

      try {
        const res = await englishCardsApiClient.post("/auth/refresh");
        setAccessToken(res.data.token);
        originalRequest.headers.Authorization = `Bearer ${res.data.token}`;
        return englishCardsApiClient(originalRequest);
      } catch (refreshError) {
        setAccessToken(null);
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  },
);
