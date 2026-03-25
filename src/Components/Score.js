import Leaderboard from "./Leaderboard";

function Score({ score, user, restart }) {
  const saveScore = () => {
    const stored = JSON.parse(localStorage.getItem("scores")) || [];

    const updated = [...stored, { name: user, score }]
      .sort((a, b) => b.score - a.score)
      .slice(0, 5);

    localStorage.setItem("scores", JSON.stringify(updated));
  };

  return (
    <div className="card">
      <h2>🎉 Score: {score}</h2>

      <button onClick={saveScore}>Save Score 💾</button>
      <button onClick={restart}>Restart 🔄</button>

      <Leaderboard />
    </div>
  );
}

export default Score;