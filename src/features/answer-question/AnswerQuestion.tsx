import Button from '../../shared/ui/button/Button'

const handleClick = () => {
    alert("Answer is accepted"); // Отображаем alert с произвольным текстом
};

const AnswerQuestion = () => {
    return (
        <Button className="button" disabled={false} onClick={handleClick}>Answer</Button>
    );
};
  
  export default AnswerQuestion;