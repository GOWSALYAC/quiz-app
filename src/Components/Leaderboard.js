import { useEffect, useState } from "react";

function Leaderboard() {
  const [data, setData] = useState([]);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("scores")) || [];
    setData(stored);
  }, []);

  return (
    <div>
      <h3>🏆 Leaderboard</h3>
      {data.map((item, i) => (
        <p key={i}>
          {i + 1}. {item.name} - {item.score}
        </p>
      ))}
    </div>
  );
}

export default Leaderboard;