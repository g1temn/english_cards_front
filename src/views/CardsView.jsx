import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";

import Card from "../components/Card";

import GridViewIcon from "@mui/icons-material/GridView";
import ArrowRightIcon from "@mui/icons-material/ArrowRight";
import ArrowLeftIcon from "@mui/icons-material/ArrowLeft";
import ShuffleIcon from "@mui/icons-material/Shuffle";
import MoreVertIcon from "@mui/icons-material/MoreVert";

import testCardsData from "../utils/testCardsData.json";
import shuffleArray from "../utils/shuffleArray.js";

export default function CardsView() {
  const [isSlider, setIsSlider] = useState(false);
  const [isShuffled, setIsShuffled] = useState(false);

  const wordsData = testCardsData;

  const displayedCardsData = useMemo(() => {
    if (!isShuffled) return wordsData;

    return shuffleArray(wordsData);
  }, [isShuffled]);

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

  return (
    <section className="w-full min-h-screen bg-bg-main px-10 font-plus-jakarta-sans text-text-main pt-20">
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
      {isSlider ? (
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
            key={displayedCardsData[currentSlideIndex].id}
            cardTitle={displayedCardsData[currentSlideIndex].title}
            cardPhonetics={displayedCardsData[currentSlideIndex].phonetics}
            cardMeaning={displayedCardsData[currentSlideIndex].meaning}
            isForSlider={true}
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
          {displayedCardsData.map((cardData) => (
            <Card
              key={cardData.id}
              cardTitle={cardData.title}
              cardPhonetics={cardData.phonetics}
              cardMeaning={cardData.meaning}
              isForSlider={false}
            />
          ))}
        </div>
      )}
    </section>
  );
}
