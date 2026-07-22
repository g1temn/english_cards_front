import { englishCardsApiClient } from "./client";

export const profileService = {
  getProfileData: async () => {
    const response = await englishCardsApiClient.get(
      "/profile/userProfileInfo",
    );
    return response.data;
  },
  getGeneralInfo: async () => {
    const response = await englishCardsApiClient.get("/profile/generalInfo");
    return response.data;
  },
};
