import { dictionaryClient } from './client';

export const dictionaryService = {
  getWordData: async (word) => {
    const response = await dictionaryClient.get(`/${word}`);
    return response.data[0]; 
  }
};