import { Opacity } from "@mui/icons-material";
import { motion } from "motion/react";

export default function AddNewCardView() {
  return (
    <section className="w-full min-h-screen flex flex-col items-center justify-center gap-3.5 bg-bg-main font-plus-jakarta-sans">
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
      />
      <motion.input
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        type="text"
        placeholder="phonetics"
        className="w-3/4 border-2 rounded-sm px-3.5 py-3 font-normal bg-amber-50 text-text-main sm:w-1/2 lg:w-1/3"
      />
      <motion.textarea
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        placeholder="meaning"
        className="w-3/4 h-40 border-2 rounded-sm px-3.5 py-3 font-normal bg-amber-50 text-text-main sm:w-1/2 lg:w-1/3"
      />
      <motion.button
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-bg-main text-text-main border-text-main border-2 px-4 py-2.5 font-normal rounded-sm"
      >
        Autocomplete
      </motion.button>
      <motion.button
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-text-main text-white px-4 py-2.5 font-bold rounded-sm"
      >
        Add new card
      </motion.button>
    </section>
  );
}
