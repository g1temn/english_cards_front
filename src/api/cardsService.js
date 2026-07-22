import { englishCardsApiClient } from "./client";

export const cardsService = {
  getCards: async () => {
    const response = await englishCardsApiClient.get("/cards");
    return response.data;
  },
};
