import { englishCardsApiClient } from "./client";

export const authService = {
  login: async (email, password) => {
    const response = await englishCardsApiClient.post("/auth/login", {
      email,
      password,
    });
    return response.data;
  },

  logout: async () => {
    const response = await englishCardsApiClient.post("/auth/logout");
    return response.data;
  },

  refreshSession: async () => {
    const response = await englishCardsApiClient.post("/auth/refresh");
    return response.data;
  },
};