import React, { useState, useEffect } from 'react';
import { useRecipeContext } from '../context/RecipeContext';
import { User } from '../types/types';
 
interface LoginFormProps {
  darkMode?: boolean;
  setUser?: React.Dispatch<React.SetStateAction<User | null>>;
}
 
const LoginForm: React.FC<LoginFormProps> = ({ darkMode = false, setUser }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const { user, logout, setUser: contextSetUser } = useRecipeContext();
 
  // Check if a user is already logged in (from localStorage)
  useEffect(() => {
    const storedUser = localStorage.getItem('currentUser');
    if (storedUser) {
      const parsedUser: User = JSON.parse(storedUser);
      (setUser || contextSetUser)?.(parsedUser);
    }
  }, []);
 
  if (user) {
    return (
      <div
        style={{
          ...styles.loggedInContainer,
          backgroundColor: darkMode ? '#1f2937' : '#fefefe',
          color: darkMode ? '#fff' : '#000',
        }}
      >
        <p style={styles.welcomeText}>Welcome back, {user.username}!</p>
        <button
          onClick={() => {
            logout();
            localStorage.removeItem('currentUser');
          }}
          style={styles.logoutButton}
        >
          Logout
        </button>
      </div>
    );
  }
 
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedUsername = username.trim();
    const trimmedPassword = password.trim();
 
    if (!trimmedUsername || !trimmedPassword) {
      alert('Please enter both username and password.');
      return;
    }
 
    // Load users from localStorage
    const savedUsers: User[] = JSON.parse(localStorage.getItem('users') || '[]');
 
    // Find user
    const existingUser = savedUsers.find(
      (u) => u.username === trimmedUsername && u.password === trimmedPassword
    );
 
    if (!existingUser) {
      alert('Invalid username or password.');
      return;
    }
 
    // Save current logged-in user
    localStorage.setItem('currentUser', JSON.stringify(existingUser));
 
    (setUser || contextSetUser)?.(existingUser);
 
    alert(`Welcome back, ${existingUser.username}!`);
 
    setUsername('');
    setPassword('');
  };
 
  return (
    <form
      onSubmit={handleSubmit}
      style={{
        ...styles.form,
        backgroundColor: darkMode ? '#1f2937' : '#fff',
        color: darkMode ? '#fff' : '#000',
      }}
    >
      <h2 style={styles.heading}>Login</h2>
      <input
        type="text"
        placeholder="Username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        required
        style={{
          ...styles.input,
          border: '1px solid ' + (darkMode ? '#555' : '#ccc'),
          backgroundColor: darkMode ? '#374151' : '#fff',
          color: darkMode ? '#fff' : '#000',
        }}
      />
      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
        style={{
          ...styles.input,
          border: '1px solid ' + (darkMode ? '#555' : '#ccc'),
          backgroundColor: darkMode ? '#374151' : '#fff',
          color: darkMode ? '#fff' : '#000',
        }}
      />
      <button type="submit" style={styles.button}>
        Login
      </button>
    </form>
  );
};
 
const styles: { [key: string]: React.CSSProperties } = {
  form: {
    maxWidth: '320px',
    margin: '4rem auto',
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
    textAlign: 'center',
    padding: '2rem',
    borderRadius: '12px',
    boxShadow: '0 10px 25px rgba(0,0,0,0.15)',
    transition: 'transform 0.3s ease, box-shadow 0.3s ease',
    cursor: 'default',
  },
  heading: { fontSize: '1.8rem', marginBottom: '1rem' },
  input: {
    padding: '12px',
    fontSize: '1rem',
    borderRadius: '6px',
    outline: 'none',
  },
  button: {
    padding: '12px',
    fontSize: '1.1rem',
    borderRadius: '6px',
    border: 'none',
    cursor: 'pointer',
    backgroundColor: '#007BFF',
    color: '#fff',
    transition: 'background-color 0.3s ease, transform 0.2s ease',
  },
  loggedInContainer: {
    maxWidth: '320px',
    margin: '4rem auto',
    padding: '2rem',
    textAlign: 'center',
    borderRadius: '12px',
    boxShadow: '0 10px 25px rgba(0,0,0,0.15)',
  },
  welcomeText: { fontSize: '1.3rem', marginBottom: '1rem' },
  logoutButton: {
    padding: '10px',
    fontSize: '1rem',
    backgroundColor: '#FF4D4D',
    color: 'white',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
  },
};
 
export default LoginForm;
 
 