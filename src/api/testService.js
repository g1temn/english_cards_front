import { englishCardsApiClient } from "./client";

export const testService = {
  getRecentTests: async () => {
    const response = await englishCardsApiClient.get("/test");
    return response.data;
  },
  recordTest: async (score) => {
    const response = await englishCardsApiClient.post("/test", { score });
    return response.data;
  },
  getTestQuestions: async () => {
    const response = await englishCardsApiClient.get("/test/questions");
    return response.data;
  },
};
