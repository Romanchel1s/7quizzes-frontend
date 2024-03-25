import { useState } from "react";

import { fetchQuestionData } from "../../entities/game/api/gameApi.mock";
import QuestionCard from "../../widget/question-card/QuestionCard";

const GameProcess = () => {
  const [questionData, setQuestionData] = useState({
    questionNumber: 0,
    points: 0,
    description:
      "Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy nibh euismod tincidunt ut laoreet dolore magna aliquam erat volutpat. Ut wisi enim ad minim veniam, quis nostrud exerci tation ullamcorper suscipit lobortis nisl ut aliquip ex ea commodo consequat?",
    answers: ["1", "2", "3"],
  });

  const fetchData = () => {
    fetchQuestionData()
      .then((data) => {
        setQuestionData(data);
      })
      .catch((error) => {
        console.error("Error fetching question data:", error);
      });
  };

  const useFeature: boolean = import.meta.env.VITE_MOCKED === "true";
  if (useFeature) {
    fetchData();
  }
  return (
    <>
      <QuestionCard
        questionNumber={questionData.questionNumber}
        points={questionData.points}
        description={questionData.description}
        answers={questionData.answers}
      />
    </>
  );
};

export default GameProcess;
