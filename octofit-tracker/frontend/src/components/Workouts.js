import React, { useEffect, useState } from 'react';

const Workouts = () => {
  const [workouts, setWorkouts] = useState([]);
  const codespaceUrl = process.env.REACT_APP_CODESPACE_NAME;
  const apiUrl = `https://${codespaceUrl}-8000.app.github.dev/api/workouts/`;

  useEffect(() => {
    fetch(apiUrl)
      .then((res) => res.json())
      .then((data) => setWorkouts(data))
      .catch((err) => console.error('Error fetching workouts:', err));
  }, [apiUrl]);

  return (
    <div>
      <h2>Entrenamientos</h2>
      <ul>
        {workouts.map((workout) => (
          <li key={workout.id}>{workout.name}</li>
        ))}
      </ul>
    </div>
  );
};

export default Workouts;
