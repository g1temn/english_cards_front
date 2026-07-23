import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { EnglishTestQuestion } from "../components/EnglishTestQuestion";
import { useNavigate } from "react-router-dom";
import { useMessage } from "../components/MessageProvider";
import { testService } from "../api/testService";
import LoadingScreen from "../components/LoadingScreen";
import { englishCardsApiClient } from "../api/client";

export default function EnglishTestView() {
  const navigate = useNavigate();
  const { addMessage } = useMessage();
  const [isLoading, setIsLoading] = useState(true);
  const [questions, setQuestions] = useState([]);
  const [userAnswers, setUserAnswers] = useState({});

  useEffect(() => {
    const getTestQuestions = async () => {
      try {
        setIsLoading(true);
        const questionsData = await testService.getTestQuestions();
        setQuestions(questionsData);
        addMessage(
          "Test containing " +
            questionsData.length +
            " questions was created for you!",
          false,
        );
      } catch (error) {
        navigate("/");
        const errorMessage = error.response?.data || error.message;
        addMessage("Couldn't format your test: " + errorMessage, true);
      } finally {
        setIsLoading(false);
      }
    };

    getTestQuestions();
  }, []);

  const handleAnswerChange = (questionId, answer) => {
    setUserAnswers((prev) => ({
      ...prev,
      [questionId]: answer,
    }));
  };

  const handleSubmit = async () => {
    let score = 0;

    questions.forEach((q) => {
      const questionId = q.testQuestionId || q.id;

      if (userAnswers[questionId] === q.rightAnswer) {
        score += 1;
      }
    });

    const percentage = Math.round((score / questions.length) * 100);

    try {
      const testSubmitResponse = await testService.recordTest(percentage);
      if (testSubmitResponse != {}) {
        navigate("/test/result", { state: { testScore: percentage } });
        addMessage("This test's result has been recorded!", false);
      }
    } catch (error) {
      navigate("/");
      addMessage("Couldn't record this test's result", true);
    }
  };

  return (
    <section className="w-full min-h-screen bg-bg-main px-10 font-plus-jakarta-sans text-text-main pt-20 flex flex-col">
      {isLoading ? (
        <LoadingScreen />
      ) : (
        <>
          <h2 className="text-5xl font-bold text-center">Test</h2>
          <div>
            {questions.map((q, index) => {
              // Safely grab the correct ID property
              const questionId = q.testQuestionId || q.id;

              return (
                <EnglishTestQuestion
                  key={questionId}
                  questionedWord={q.questionedWord}
                  answers={q.answers}
                  selectedAnswer={userAnswers[questionId]}
                  onAnswerChange={(answer) =>
                    handleAnswerChange(questionId, answer)
                  }
                  questionNumber={index + 1} // Uses the map index instead of q.index
                />
              );
            })}
          </div>
          <motion.button
            className="font-bold text-lg py-2 px-3.5 mt-8 rounded-md bg-text-main text-white ml-auto hover:brightness-90 transition ease-in duration-150"
            onClick={handleSubmit}
          >
            Submit answers
          </motion.button>
        </>
      )}
    </section>
  );
}
