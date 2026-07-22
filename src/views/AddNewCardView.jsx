import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Opacity } from "@mui/icons-material";
import { motion } from "motion/react";
import { useWordData } from "../api/useGetWordData";
import { cardsService } from "../api/cardsService";
import { useMessage } from "../components/MessageProvider";

export default function AddNewCardView() {
  const [word, setWord] = useState("");
  const [phonetics, setPhonetics] = useState("");
  const [meaning, setMeaning] = useState("");

  const { wordData, loading, error, executeSearch } = useWordData();

  useEffect(() => {
    if (wordData) {
      setWord(wordData.word || word);
      setPhonetics(wordData.phonetic || "");
      setMeaning(wordData.definitionsString || "");
    }
  }, [wordData]);

  const { addMessage } = useMessage();
  const navigate = useNavigate();

  const handleCardCreation = async (e) => {
    e.preventDefault();
    try {
      await cardsService.createCard(word, phonetics, meaning);
      addMessage("The new card has been created successfully!", false);
      navigate("/");
    } catch (error) {
      addMessage("Couldn't create new card!", true);
    }
  };

  return (
    <form
      onSubmit={handleCardCreation}
      className="w-full min-h-screen flex flex-col items-center justify-center gap-3.5 bg-bg-main font-plus-jakarta-sans"
    >
      <motion.h2
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="font-bold text-3xl"
      >
        Add another card
      </motion.h2>
      <motion.input
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        type="text"
        placeholder="title"
        className="w-3/4 border-2 rounded-sm px-3.5 py-3 font-normal bg-amber-50 text-text-main sm:w-1/2 lg:w-1/3"
        value={word}
        onChange={(e) => setWord(e.target.value)}
      />
      <motion.input
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        type="text"
        placeholder="phonetics"
        className="w-3/4 border-2 rounded-sm px-3.5 py-3 font-normal bg-amber-50 text-text-main sm:w-1/2 lg:w-1/3"
        value={phonetics}
        onChange={(e) => setPhonetics(e.target.value)}
      />
      <motion.textarea
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        placeholder="meaning"
        className="w-3/4 h-40 border-2 rounded-sm px-3.5 py-3 font-normal bg-amber-50 text-text-main sm:w-1/2 lg:w-1/3 resize-none"
        value={meaning}
        onChange={(e) => setMeaning(e.target.value)}
      />
      <motion.button
        type="button"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-bg-main text-text-main border-text-main border-2 px-4 py-2.5 font-normal rounded-sm"
        onClick={() => executeSearch(word)}
      >
        {loading ? "Fetching..." : "Autocomplete"}
      </motion.button>
      <motion.button
        type="submit"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-text-main text-white px-4 py-2.5 font-bold rounded-sm"
      >
        Add new card
      </motion.button>
    </form>
  );
}
