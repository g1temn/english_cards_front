import { Link, useLocation } from "react-router-dom";
import { motion } from "motion/react";

export default function TestResultView() {
  const location = useLocation();
  const testScore = location.state?.testScore || 0;
  
  return (
    <section className="w-full h-screen bg-bg-main flex flex-col gap-8 items-center justify-center font-plus-jakarta-sans text-center px-10">
      <motion.h1
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="text-text-main text-4xl sm:text-6xl font-bold"
      >
        Taken test's result
      </motion.h1>
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        className="bg-text-main p-10 sm:p-14 w-full sm:w-2/3 rounded-4xl shadow-md text-center"
      >
        <h3 className="text-white text-xl sm:text-3xl font-semibold">
          {testScore}%{" "}
          {testScore > 65 ? "You did great!" : "Could be better..."}
        </h3>
        <div className="flex-1 h-12 w-full flex flex-row rounded-full overflow-hidden mt-3.5">
          <motion.div
            className="h-full bg-green-500 flex items-center justify-end text-white font-bold text-3xl pr-3.5"
            initial={{ width: 0 }}
            animate={{ width: `${testScore}%` }}
            transition={{ duration: 1, ease: "easeOut", delay: 0.3 }}
          />
          <div className="h-full bg-red-500 flex-1"></div>
        </div>
      </motion.div>
      <motion.div
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        className="font-plus-jakarta-sans flex flex-col sm:flex-row gap-5 text-lg sm:text-2xl"
      >
        <Link
          to="/test"
          className="text-text-accent hover:brightness-90 transition ease-in duration-150"
        >
          Take another test
        </Link>
        <Link
          to="/profile"
          className="text-text-accent hover:brightness-90 transition ease-in duration-150"
        >
          View your profile
        </Link>
      </motion.div>
    </section>
  );
}
