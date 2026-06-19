import { motion } from "motion/react";

export default function GeneralInfoCard(props) {
  const { cardIcon, cardTitle, cardValue } = props;

  return (
    <motion.div
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{
        type: "spring",
        stiffness: 260,
        damping: 15,
      }}
      className="h-40 w-full font-plus-jakarta-sans rounded-lg bg-text-main text-white flex flex-col gap-3.5 items-center justify-center drop-shadow-sm"
    >
      <div className="font-medium text-xl flex flex-row gap-1.5 items-center justify-center font-plus-jakarta-sans">
        {cardTitle} {cardIcon}
      </div>
      <div className="font-extrabold text-6xl font-plus-jakarta-sans">
        {cardValue}
      </div>
    </motion.div>
  );
}
