import React, { useEffect, useState } from 'react';

const Leaderboard = () => {
  const [leaders, setLeaders] = useState([]);
  const codespaceUrl = process.env.REACT_APP_CODESPACE_NAME;
  const apiUrl = `https://${codespaceUrl}-8000.app.github.dev/api/leaderboard/`;

  useEffect(() => {
    fetch(apiUrl)
      .then((res) => res.json())
      .then((data) => setLeaders(data))
      .catch((err) => console.error('Error fetching leaderboard:', err));
  }, [apiUrl]);

  return (
    <div>
      <h2>Tabla de líderes</h2>
      <ul>
        {leaders.map((leader) => (
          <li key={leader.id}>{leader.username}: {leader.score}</li>
        ))}
      </ul>
    </div>
  );
};

export default Leaderboard;
