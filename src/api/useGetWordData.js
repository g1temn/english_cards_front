import { useState, useRef } from "react";
import { dictionaryService } from "./dictionaryService";

export const useWordData = () => {
  const [wordData, setWordData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const abortControllerRef = useRef(null);

  const executeSearch = async (searchTerm) => {
    if (!searchTerm || searchTerm.trim() === "") {
      setWordData({
        phonetic: "",
        definitionsString: "",
      });
      setError(null);
      setLoading(false);
      return;
    }

    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }

    const controller = new AbortController();
    abortControllerRef.current = controller;

    try {
      setLoading(true);

      const rawData = await dictionaryService.getWordData(searchTerm, {
        signal: controller.signal,
      });

      const allDefinitionsArray = [];
      rawData.meanings.forEach((meaning) => {
        meaning.definitions.forEach((def) => {
          allDefinitionsArray.push(
            `[${meaning.partOfSpeech}] ${def.definition}`,
          );
        });
      });

      const combinedDefinitionsString = allDefinitionsArray.join("\n");

      const wordDataObject = {
        phonetic: rawData.phonetic,
        definitionsString: combinedDefinitionsString,
      };

      setWordData(wordDataObject);
    } catch (err) {
      setError(err.message || "Something went wrong fetching the word.");
      setWordData({
        phonetic: "",
        definitionsString: "",
      });
    } finally {
      setLoading(false);
    }
  };

  return { wordData, loading, error, executeSearch };
};
