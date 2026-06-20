import { useState } from "react";
import { motion } from "motion/react"

export default function Card(props) {
  const { cardTitle, cardPhonetics, cardMeaning, isForSlider } = props;
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <motion.div
      initial={{opacity: 0}}
      animate={{ opacity: 1 }}
      onClick={() => setIsFlipped(!isFlipped)}
      className={`w-full cursor-pointer perspective-[1000px] ${
        isForSlider ? "h-80 max-w-1/2" : "h-48"
      }`}
    >
      <div
        className={`relative w-full h-full transition-all duration-500 transform-3d ${
          isFlipped ? "transform-[rotateY(180deg)]" : ""
        }`}
      >
        <div className="absolute inset-0 w-full h-full bg-bg-main brightness-95 flex items-center justify-center text-2xl font-medium rounded-sm drop-shadow-md backface-hidden">
          {cardTitle}
        </div>
        <div className="absolute inset-0 w-full h-full bg-text-main text-white flex flex-col items-center justify-center text-xs px-10 py-0.5 rounded-sm drop-shadow-md backface-hidden transform-[rotateY(180deg)]">
          <span className="font-bold">{cardPhonetics}</span>
          <span>{cardMeaning}</span>
        </div>
      </div>
    </motion.div>
  );
}
