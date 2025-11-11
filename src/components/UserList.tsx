import React, { useEffect, useState } from "react";
import { User } from "../types/types"; // ✅ Import your User interface

const API_BASE_URL = "http://localhost:5000"; // your backend

const UserList: React.FC = () => {
  const [users, setUsers] = useState<User[]>([]); // ✅ Strongly type the state
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/users`);
        if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
        const data: User[] = await res.json(); // ✅ Tell TS what type we expect
        setUsers(data);
      } catch (error) {
        console.error("Error fetching users:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  if (loading) return <p>Loading users...</p>;

  return (
    <div style={styles.container}>
      <h2>Registered Users</h2>
      {users.length === 0 ? (
        <p>No users found.</p>
      ) : (
        <ul style={styles.list}>
          {users.map((user) => (
            <li key={user.id} style={styles.listItem}>
              <strong>{user.username}</strong> (ID: {user.id})
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

const styles = {
  container: {
    maxWidth: "400px",
    margin: "2rem auto",
    padding: "1rem",
    borderRadius: "10px",
    boxShadow: "0 5px 15px rgba(0,0,0,0.1)",
    background: "#fff",
  },
  list: {
    listStyle: "none",
    padding: 0,
  },
  listItem: {
    background: "#f3f4f6",
    margin: "8px 0",
    padding: "10px",
    borderRadius: "8px",
  },
};

export default UserList;

