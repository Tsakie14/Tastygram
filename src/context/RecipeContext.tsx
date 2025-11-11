// src/context/RecipeContext.tsx
import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Recipe, User } from '../types/types'; // ✅ use your actual path
import { v4 as uuidv4 } from 'uuid';

interface RecipeContextType {
  user: User | null;
  setUser: React.Dispatch<React.SetStateAction<User | null>>;
  signup: (username: string, password: string) => void;
  login: (username: string, password: string) => boolean;
  logout: () => void;
  recipes: Recipe[];
  addRecipe: (recipe: Recipe) => void;
}

// ✅ Extend User to include password internally (not exposed)
interface UserWithPassword extends User {
  password: string;
}

const RecipeContext = createContext<RecipeContextType | undefined>(undefined);

export const RecipeProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [registeredUsers, setRegisteredUsers] = useState<UserWithPassword[]>([]);
  const [recipes, setRecipes] = useState<Recipe[]>([]);

  // ✅ Signup
  const signup = (username: string, password: string) => {
    const existing = registeredUsers.find((u) => u.username === username);
    if (existing) {
      alert('Username already exists');
      return;
    }

    const newUser: UserWithPassword = {
      id: uuidv4(),
      username,
      password,
    };

    setRegisteredUsers((prev) => [...prev, newUser]);
    setUser(newUser);
    localStorage.setItem('currentUser', JSON.stringify(newUser));
  };

  // ✅ Login
  const login = (username: string, password: string) => {
    const existingUser = registeredUsers.find(
      (u) => u.username === username && u.password === password
    );
    if (existingUser) {
      setUser(existingUser);
      localStorage.setItem('currentUser', JSON.stringify(existingUser));
      return true;
    }
    alert('Invalid username or password');
    return false;
  };

  // ✅ Logout
  const logout = () => {
    setUser(null);
    localStorage.removeItem('currentUser');
  };

  // ✅ Add Recipe
  const addRecipe = (recipe: Recipe) => {
    if (!user) {
      alert('Please log in to add a recipe');
      return;
    }

    const newRecipe = {
      ...recipe,
      id: uuidv4(),
      author: user.username,
    };

    setRecipes((prev) => [...prev, newRecipe]);
  };

  return (
    <RecipeContext.Provider
      value={{
        user,
        setUser,
        signup,
        login,
        logout,
        recipes,
        addRecipe,
      }}
    >
      {children}
    </RecipeContext.Provider>
  );
};

// ✅ Custom Hook
export const useRecipeContext = () => {
  const context = useContext(RecipeContext);
  if (!context) {
    throw new Error('useRecipeContext must be used within a RecipeProvider');
  }
  return context;
};
