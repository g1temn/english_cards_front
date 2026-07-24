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

  register: async (username, email, password) => {
    const response = await englishCardsApiClient.post("/auth/register", {
      username,
      email,
      password,
    });
    return response.data;
  },
  deleteUser: async () => {
    const response = await englishCardsApiClient.delete("/auth/delete");
    return response.data;
  },
};
