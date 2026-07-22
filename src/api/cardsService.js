import { englishCardsApiClient } from "./client";

export const cardsService = {
  getCards: async () => {
    const response = await englishCardsApiClient.get("/cards");
    return response.data;
  },
  deleteCardById: async (cardId) => {
    const response = await englishCardsApiClient.delete(`/cards/${cardId}`);
    return response.data;
  },
  editCardById: async (cardId, title, phonetics, meaning) => {
    const response = await englishCardsApiClient.put(`/cards/${cardId}`, {
      title,
      phonetics,
      meaning,
    });
    return response.data;
  },
  createCard: async (title, phonetics, meaning) => {
    const response = await englishCardsApiClient.post("/cards", {
      title,
      phonetics,
      meaning,
    });
    return response.data;
  },
};
