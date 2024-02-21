type ChooseAnswerProps = {
    answers: string[];
  };
  
  const ChooseAnswer = ({ answers }: ChooseAnswerProps) => {
    return (
      <ul className="answer-list">
        {answers.map((answer) => (
          <li key={answer} className="answer-list__item">
            <button className="answer-list__item-button">{answer}</button>
          </li>
        ))}
      </ul>
    );
  };
  
  export default ChooseAnswer;