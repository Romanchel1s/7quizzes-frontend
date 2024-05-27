import "./ScoreBoard.css";
type Player = {
  playerId: string;
  name: string;
  score: number;
};
type ScoreBoardProps = {
  className?: string;
  playersScore: Player[];
};
const ScoreBoard = ({ playersScore, className }: ScoreBoardProps) => {
  return (
    <div className={`score-board ${className}`}>
      <table>
        <thead>
          <tr>
            <th>Player</th>
            <th>Score</th>
          </tr>
        </thead>
        <tbody>
          {playersScore.map((player, index) => (
            <tr key={index}>
              <td>{player.name}</td>
              <td>{player.score}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
export default ScoreBoard;
