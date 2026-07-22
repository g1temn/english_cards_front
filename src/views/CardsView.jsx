import { useMemo, useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";

import Card from "../components/Card";
import EditCardMenu from "../components/EditCardMenu.jsx";

import GridViewIcon from "@mui/icons-material/GridView";
import ArrowRightIcon from "@mui/icons-material/ArrowRight";
import ArrowLeftIcon from "@mui/icons-material/ArrowLeft";
import ShuffleIcon from "@mui/icons-material/Shuffle";
import MoreVertIcon from "@mui/icons-material/MoreVert";

import shuffleArray from "../utils/shuffleArray.js";

import { cardsService } from "../api/cardsService.js";
import { useMessage } from "../components/MessageProvider.jsx";

export default function CardsView() {
  const [isSlider, setIsSlider] = useState(false);
  const [isShuffled, setIsShuffled] = useState(false);
  const [wordsData, setWordsData] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [editingCard, setEditingCard] = useState(null);
  const { addMessage } = useMessage();

  useEffect(() => {
    const getCardsData = async () => {
      setIsLoading(true);
      try {
        const cardsData = await cardsService.getCards();
        setWordsData(cardsData);
        addMessage("Fetched your cards successfully!", false);
      } catch (error) {
        setWordsData([]);
        addMessage("Couldn't fetch your cards!", true);
      } finally {
        setIsLoading(false);
      }
    };

    getCardsData();
  }, [addMessage]);

  const displayedCardsData = useMemo(() => {
    if (!isShuffled) return wordsData;
    return shuffleArray(wordsData);
  }, [isShuffled, wordsData]);

  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);

  const nextSlide = () => {
    setCurrentSlideIndex((prevIndex) =>
      prevIndex === displayedCardsData.length - 1 ? 0 : prevIndex + 1,
    );
  };

  const prevSlide = () => {
    setCurrentSlideIndex((prevIndex) =>
      prevIndex === 0 ? displayedCardsData.length - 1 : prevIndex - 1,
    );
  };

  const handleCardDeletion = async (cardIdToRemove) => {
    try {
      await cardsService.deleteCardById(cardIdToRemove);

      const updatedWordsData = wordsData.filter(
        (item) => item.cardId !== cardIdToRemove,
      );
      setWordsData(updatedWordsData);
      addMessage("The card was deleted successfully!", false);

      if (isSlider && currentSlideIndex >= updatedWordsData.length) {
        setCurrentSlideIndex(Math.max(0, updatedWordsData.length - 1));
      }
    } catch (error) {
      addMessage("Couldn't delete the card!", true);
    }
  };

  const handleCardEditing = async (cardIdToEdit, title, phonetics, meaning) => {
    try {
      await cardsService.editCardById(cardIdToEdit, title, phonetics, meaning);

      setWordsData((prevData) =>
        prevData.map((card) =>
          card.cardId === cardIdToEdit
            ? { ...card, title, phonetics, meaning }
            : card,
        ),
      );

      addMessage("Card updated successfully!", false);
      setEditingCard(null);
    } catch (error) {
      addMessage("Failed to update the card!", true);
    }
  };

  return (
    <section className="w-full min-h-screen bg-bg-main px-10 font-plus-jakarta-sans text-text-main pt-20">
      <AnimatePresence>
        {editingCard && (
          <EditCardMenu
            cardData={editingCard}
            onClose={() => setEditingCard(null)}
            onSave={handleCardEditing}
          />
        )}
      </AnimatePresence>
      <div className="flex flex-row justify-between font-semibold h-10 mb-6">
        <Link
          to="/add-new-card"
          className="text-lg py-0.5 px-3.5 rounded-md bg-text-main text-white flex items-center justify-center hover:brightness-90 transition ease-in duration-150"
        >
          Add new card
        </Link>
        <div className="flex flex-row gap-5">
          <button
            title={isSlider ? "Switch to grid view" : "Switch to slider view"}
            onClick={() => setIsSlider(!isSlider)}
            className="bg-text-main w-10 h-10 rounded-full text-white flex items-center justify-center hover:brightness-90 transition ease-in duration-150"
          >
            {isSlider ? (
              <GridViewIcon />
            ) : (
              <ArrowRightIcon sx={{ fontSize: 40 }} />
            )}
          </button>
          <button
            title={
              isShuffled
                ? "Switch to ordered displaying"
                : "Switch to shuffled displaying"
            }
            onClick={() => setIsShuffled(!isShuffled)}
            className="bg-text-main w-10 h-10 rounded-full text-white flex items-center justify-center hover:brightness-90 transition ease-in duration-150"
          >
            {isShuffled ? <MoreVertIcon /> : <ShuffleIcon />}
          </button>
        </div>
      </div>

      {isLoading ? (
        <div className="text-center mt-20 text-3xl text-text-main opacity-80">
          Loading cards...
        </div>
      ) : displayedCardsData.length === 0 ? (
        <div className="text-center mt-20 text-3xl text-text-main opacity-80">
          No cards found. Add one to get started!
        </div>
      ) : isSlider ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex flex-row items-center justify-center w-full gap-10 mt-40"
        >
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={prevSlide}
            className="bg-text-main rounded-full text-white flex items-center justify-center"
          >
            <ArrowLeftIcon sx={{ fontSize: 60 }} />
          </motion.button>
          <Card
            key={displayedCardsData[currentSlideIndex].cardId}
            cardTitle={displayedCardsData[currentSlideIndex].title}
            cardPhonetics={displayedCardsData[currentSlideIndex].phonetics}
            cardMeaning={displayedCardsData[currentSlideIndex].meaning}
            isForSlider={true}
            onDelete={() =>
              handleCardDeletion(displayedCardsData[currentSlideIndex].cardId)
            }
            onEdit={() => setEditingCard(displayedCardsData[currentSlideIndex])}
          />
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={nextSlide}
            className="bg-text-main rounded-full text-white flex items-center justify-center"
          >
            <ArrowRightIcon sx={{ fontSize: 60 }} />
          </motion.button>
        </motion.div>
      ) : (
        <div className="grid gap-5 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence>
            {displayedCardsData.map((cardData) => (
              <Card
                key={cardData.cardId}
                cardTitle={cardData.title}
                cardPhonetics={cardData.phonetics}
                cardMeaning={cardData.meaning}
                isForSlider={false}
                onDelete={() => handleCardDeletion(cardData.cardId)}
                onEdit={() => setEditingCard(cardData)}
              />
            ))}
          </AnimatePresence>
        </div>
      )}
    </section>
  );
}
