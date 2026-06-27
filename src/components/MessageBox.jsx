import { motion } from "motion/react";

import ClearIcon from "@mui/icons-material/Clear";
import SmsFailedIcon from "@mui/icons-material/SmsFailed";
import ThumbUpAltIcon from "@mui/icons-material/ThumbUpAlt";

export default function MessageBox(props) {
  const { messageText, isError } = props;

  return (
    <motion.div
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      exit={{ scale: 0, opacity: 0 }}
      className={`min-h-8 h-fit w-full border-2 text-md font-plus-jakarta-sans shadow-md flex flex-col gap-3.5 p-3.5 rounded-lg ${
        isError
          ? "bg-red-400 border-red-950 text-red-950"
          : "bg-green-400 border-green-950 text-green-950"
      }`}
    >
      <h1 className="font-bold flex flex-row gap-3.5 text-2xl items-center ">
        {isError ? <SmsFailedIcon sx={{fontSize: 30}} /> : <ThumbUpAltIcon sx={{fontSize: 30}} />}
        {isError ? "Fail" : "Success"}
      </h1>
      <p className="font-light">{messageText}</p>
    </motion.div>
  );
}
