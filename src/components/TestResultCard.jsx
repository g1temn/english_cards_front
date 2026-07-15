import { motion } from "framer-motion";

export default function TestResultCard(props) {
  const { testDate, testScore } = props;

  return (
    <div className="w-full flex flex-row justify-between items-center rounded-lg border-4 border-text-main p-5">
      <p className="text-md font-medium sm:text-2xl">Test: {testDate}</p>
      <div className="w-1/2 flex flex-row items-center gap-4">
        <div className="flex-1 h-3 flex flex-row rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-green-500"
            initial={{ width: 0 }}
            animate={{ width: `${testScore}%` }}
            transition={{ duration: 1, ease: "easeOut" }}
          />
          <div className="h-full bg-red-500 flex-1"></div>
        </div>
        <p className="font-bold text-2xl w-16 text-right">{testScore}%</p>
      </div>
    </div>
  );
}
