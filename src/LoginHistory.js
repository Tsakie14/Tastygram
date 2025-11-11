import React, { useState, useEffect } from 'react';
function LoginHistory() {
  const [history, setHistory] = useState([]);

  useEffect(() => {
    fetch('http://192.168.0.196:5000/api/login-history')
      .then(response => {
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        return response.json();
      })
      .then(data => setHistory(data))
      .catch(error => console.error('Error fetching login history:', error));
  }, []);

  return (
    <div>
      <h2>Login History</h2>
      <ul>
        {history.map((entry, index) => (
          <li key={index}>
            User: {entry.username} — Time: {entry.login_time}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default LoginHistory;