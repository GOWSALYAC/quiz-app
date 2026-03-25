import { useState, useEffect } from "react";
import Login from "./Components/Login";
import Quiz from "./Components/Quiz";
import Score from "./Components/Score";
import Navbar from "./Components/Navbar";
import Leaderboard from "./Components/Leaderboard";

import "./App.css";

function App() {
  const [user, setUser] = useState(null);
  const [score, setScore] = useState(0);
  const [showScore, setShowScore] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("user");
    if (saved) setUser(saved);
  }, []);

  const restart = () => {
    setScore(0);
    setShowScore(false);
  };

  if (!user) return <Login setUser={setUser} />;

  return (
    <div className="app">
      <Navbar user={user} setUser={setUser} />

      {showScore ? (
        <Score score={score} user={user} restart={restart} />
      ) : (
        <Quiz setScore={setScore} setShowScore={setShowScore} />
      )}
      <Leaderboard/>
    </div>
  );
}

export default App;