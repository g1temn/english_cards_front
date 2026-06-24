import { useState } from "react";
import { motion } from "motion/react";
import { EnglishTestQuestion } from "../components/EnglishTestQuestion";
import { useNavigate } from 'react-router-dom';

export default function EnglishTestView() {
  const questions = [
    {
      id: 1,
      questionedWord: "Ubiquitous",
      answers: ["Rare", "Found everywhere", "Expensive"],
      rightAnswer: "Found everywhere",
    },
    {
      id: 2,
      questionedWord: "Ephemeral",
      answers: ["Lasting for a very short time", "Giant", "Glowing"],
      rightAnswer: "Lasting for a very short time",
    },
  ];

  const navigate = useNavigate();

  const [userAnswers, setUserAnswers] = useState({});

  const handleAnswerChange = (questionId, answer) => {
    setUserAnswers((prev) => ({
      ...prev,
      [questionId]: answer,
    }));
  };

  const handleSubmit = () => {
    let score = 0;

    questions.forEach((q) => {
      if (userAnswers[q.id] === q.rightAnswer) {
        score += 1;
      }
    });

    const percentage = Math.round((score / questions.length) * 100);

    navigate("/test/result", { state: { testScore: percentage } });
  };

  return (
    <section className="w-full min-h-screen bg-bg-main px-10 font-plus-jakarta-sans text-text-main pt-20 flex flex-col">
      <h2 className="text-5xl font-bold text-center">Test</h2>
      <div>
        {questions.map((q) => (
          <EnglishTestQuestion
            key={q.id}
            questionedWord={q.questionedWord}
            answers={q.answers}
            selectedAnswer={userAnswers[q.id]}
            onAnswerChange={(answer) => handleAnswerChange(q.id, answer)}
          />
        ))}
      </div>
      <motion.button
        className="font-bold text-lg py-2 px-3.5 mt-8 rounded-md bg-text-main text-white ml-auto hover:brightness-90 transition ease-in duration-150"
        onClick={handleSubmit}
      >
        Submit answers
      </motion.button>
    </section>
  );
}
