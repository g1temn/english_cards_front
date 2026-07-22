import { useState } from "react";
import { motion } from "motion/react";

import DeleteOutlineOutlinedIcon from "@mui/icons-material/DeleteOutlineOutlined";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";

export default function Card(props) {
  const {
    cardTitle,
    cardPhonetics,
    cardMeaning,
    isForSlider,
    onDelete,
    onEdit,
  } = props;
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className={`w-full cursor-pointer perspective-[1000px] flex flex-col ${
        isForSlider ? "max-w-1/2" : ""
      }`}
      exit={{ opacity: 0, scale: 0.5 }}
    >
      <div
        onClick={() => setIsFlipped(!isFlipped)}
        className={`relative w-full transition-all duration-500 transform-3d ${
          isForSlider ? "h-80" : "h-60"
        } ${isFlipped ? "transform-[rotateY(180deg)]" : ""}`}
      >
        <div className="absolute inset-0 w-full h-full bg-bg-main brightness-95 flex items-center justify-center text-2xl font-medium rounded-sm drop-shadow-md backface-hidden">
          {cardTitle}
        </div>

        <div 
          className="absolute inset-0 w-full h-full bg-text-main text-white text-xs rounded-sm drop-shadow-md backface-hidden transform-[rotateY(180deg)] 
          overflow-y-auto 
          [&::-webkit-scrollbar]:w-1.5 
          [&::-webkit-scrollbar-track]:bg-transparent 
          [&::-webkit-scrollbar-thumb]:bg-white/30 
          [&::-webkit-scrollbar-thumb]:rounded-full 
          hover:[&::-webkit-scrollbar-thumb]:bg-white/50"
        >
          <div className="flex flex-col items-center justify-center min-h-full px-10 py-4">
            <span className="font-bold text-center mb-1">{cardPhonetics}</span>
            <span className="text-center">{cardMeaning}</span>
          </div>
        </div>
      </div>

      <div className="mt-2.5 flex flex-row gap-6 w-full h-auto align-center justify-between shrink-0">
        <motion.button
          onClick={onEdit}
          whileTap={{ scale: 0.95, filter: "brightness(0.8)" }}
          className="bg-blue-300 text-white py-1.5 px-3.5 rounded-lg font-bold w-full flex flex-row gap-1.5 items-center justify-center"
        >
          Edit <EditOutlinedIcon sx={{ fontSize: 20 }} />
        </motion.button>
        <motion.button
          onClick={onDelete}
          whileTap={{ scale: 0.95, filter: "brightness(0.8)" }}
          className="bg-orange-300 text-white py-1.5 px-3.5 rounded-lg font-bold w-full flex flex-row gap-1.5 items-center justify-center"
        >
          Delete <DeleteOutlineOutlinedIcon sx={{ fontSize: 20 }} />
        </motion.button>
      </div>
    </motion.div>
  );
}