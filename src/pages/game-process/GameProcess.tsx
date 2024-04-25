import { useEffect, useState } from "react";

import { fetchQuestionDataApi } from "src/entities/game/api/gameApi";
import { fetchQuestionData } from "src/entities/game/api/gameApi.mock";
import QuestionCard from "src/widget/question-card/QuestionCard";

type QuestionData = {
  questionText: string;
  questionId: string;
  answersList: {
    answerId: string;
    answerText: string;
  }[];
};

const GameProcess = () => {
  const [questionData, setQuestionData] = useState<QuestionData>();
  const [questionNumber, setQuestionNumber] = useState(0);
  const [points, setPoints] = useState(0);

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
      fetchQuestionDataApi(roomId, questionId)
        .then((data) => {
          if (data) {
            setQuestionData(data);
            setQuestionNumber(1);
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
        questionNumber={questionNumber || 0}
        points={points || 0}
        description={questionData?.questionText || ""}
        answers={questionData?.answersList || []}
        roomId={localStorage.getItem("roomId") || ""}
        questionId={questionData?.questionId || ""}
        setQuestionData={setQuestionData}
        setQuestionNumber={setQuestionNumber}
        setPoints={setPoints}
      />
    </>
  );
};

export default GameProcess;
