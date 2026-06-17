import { useMemo, useState } from "react";
import Card from "../components/Card";

import GridViewIcon from "@mui/icons-material/GridView";
import ArrowRightIcon from "@mui/icons-material/ArrowRight";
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

  return (
    <section className="w-full min-h-screen bg-bg-main px-10 font-plus-jakarta-sans text-text-main">
      <div className="flex flex-row justify-between font-semibold h-10 mb-6">
        <button className="text-lg py-0.5 px-3.5 rounded-md bg-text-main text-white flex items-center justify-center hover:brightness-90 transition ease-in duration-150">
          Add new card
        </button>
        <div className="flex flex-row gap-5">
          <button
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
            onClick={() => setIsShuffled(!isShuffled)}
            className="bg-text-main w-10 h-10 rounded-full text-white flex items-center justify-center hover:brightness-90 transition ease-in duration-150"
          >
            {isShuffled ? <MoreVertIcon /> : <ShuffleIcon />}
          </button>
        </div>
      </div>
      <div className="grid gap-5 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        {displayedCardsData.map((cardData) => (
          <Card
            key={cardData.id}
            cardTitle={cardData.title}
            cardPhonetics={cardData.phonetics}
            cardMeaning={cardData.meaning}
          ></Card>
        ))}
      </div>
    </section>
  );
}
