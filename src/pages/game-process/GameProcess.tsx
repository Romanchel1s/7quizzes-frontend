import { useEffect, useState } from "react";

import { fetchQuestionData } from "../../entities/game/api/gameApi.mock";
import QuestionCard from "../../widget/question-card/QuestionCard";

type QuestionData = {
  questionText: string;
  questionNumber: number;
  points: number;
  answersList: {
    answerId: string;
    answerText: string;
  }[];
};

const GameProcess = () => {
  const [questionData, setQuestionData] = useState<QuestionData>();

  const fetchData = () => {
    fetchQuestionData()
      .then((data) => {
        setQuestionData(data);
      })
      .catch((error) => {
        console.error("Error fetching question data:", error);
      });
  };

  useEffect(() => {
    const roomId = localStorage.getItem("roomId");
    const questionId = localStorage.getItem("questionId");
    const useFeature: boolean = import.meta.env.VITE_MOCKED === "true";

    if (useFeature) {
      fetchData();
    } else {
      fetch(
        `http://purtov.ws/api/rooms/${roomId}/game/question/${questionId}`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
        }
      )
        .then((response) => {
          if (!response.ok) {
            throw new Error("Network response was not ok");
          }
          return response.json();
        })
        .then((data) => {
          if (data) {
            console.log("Ответ сервера:", data);
            setQuestionData(data);
          }
        })
        .catch((error) => {
          console.error("Произошла ошибка:", error);
        });
    }
  }, []);

  return (
    <>
      <QuestionCard
        questionNumber={questionData?.questionNumber || 0}
        points={questionData?.points || 0}
        description={questionData?.questionText || ""}
        answers={questionData?.answersList || []}
        roomId={localStorage.getItem("roomId") || ""}
        questionId={localStorage.getItem("questionId") || ""}
      />
    </>
  );
};

export default GameProcess;
