import { motion } from "motion/react";

export function EnglishTestQuestion(props) {
  const { questionedWord, answers, selectedAnswer, onAnswerChange, questionNumber } = props;

  return (
    <div className="mt-8">
      <h3 className="font-bold text-xl mb-6">
        {questionNumber}. What does the word "{questionedWord}" mean?
      </h3>
      <div className="flex flex-col gap-3">
        {answers.map((answer, index) => {
          const isSelected = selectedAnswer === answer;

          return (
            <div key={index}>
              <motion.label
                whileTap={{ scale: 0.95, opacity: 0.8 }}
                className={`block w-full sm:w-3/4 cursor-pointer px-5 py-4 rounded-xl border-2 transition-all duration-200 ${
                  isSelected
                    ? "border-text-main bg-stone-100 text-text-main font-semibold shadow-sm"
                    : "border-stone-200 bg-white text-stone-700 hover:border-stone-300 hover:bg-stone-50"
                }`}
              >
                <input
                  type="radio"
                  className="hidden"
                  name={`${questionedWord}-${questionNumber}`} 
                  value={answer}
                  checked={isSelected}
                  onChange={() => {
                    if (isSelected) {
                      onAnswerChange(null);
                    } else {
                      onAnswerChange(answer);
                    }
                  }}
                />
                <span className="text-lg">{answer}</span>
              </motion.label>
            </div>
          );
        })}
      </div>
    </div>
  );
}