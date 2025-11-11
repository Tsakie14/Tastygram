// src/pages/LoginHistoryPage.tsx
import React, { useEffect, useState } from "react";

const API_BASE_URL = "http://localhost:5000";

// ✅ Define a type for each login entry
interface LoginEntry {
  username: string;
  timestamp: string;
}

const LoginHistory: React.FC = () => {
  // ✅ Tell TypeScript what type of data `history` holds
  const [history, setHistory] = useState<LoginEntry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/login-history`);
        if (!res.ok) throw new Error(`HTTP error! Status: ${res.status}`);
        const data: LoginEntry[] = await res.json(); // ✅ typed response
        setHistory(data);
      } catch (error) {
        console.error("Error fetching login history:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchHistory();
  }, []);

  if (loading) return <p>Loading login history...</p>;

  return (
    <div style={styles.container}>
      <h2>Login History</h2>
      {history.length === 0 ? (
        <p>No login activity found.</p>
      ) : (
        <ul style={styles.list}>
          {history.map((entry, i) => (
            <li key={i} style={styles.listItem}>
              <strong>{entry.username}</strong> — {entry.timestamp}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

// Optional inline styling
const styles = {
  container: {
    maxWidth: "500px",
    margin: "2rem auto",
    padding: "1rem",
    background: "#fff",
    borderRadius: "10px",
    boxShadow: "0 5px 15px rgba(0,0,0,0.1)",
  },
  list: { listStyle: "none", padding: 0 },
  listItem: {
    background: "#f3f4f6",
    margin: "8px 0",
    padding: "10px",
    borderRadius: "8px",
  },
};

export default LoginHistory;
