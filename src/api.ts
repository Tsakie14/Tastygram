// src/api.ts

// Base URL for your backend API
export const API_BASE_URL = 'http://localhost:5000';

// ---------- TYPES ----------
export interface User {
  id?: number;
  username: string;
  password?: string;
}

export interface Recipe {
  id?: number | string;
  title: string;
  description: string;
  category: string;
  imageUrl?: string;
  ingredients: string[] | string;
  steps: string;
  author?: string;
}

// ---------- AUTH FUNCTIONS ----------

/**
 * Sign up a new user
 */
export async function signup(username: string, password: string): Promise<User> {
  try {
    const res = await fetch(`${API_BASE_URL}/signup`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password }),
    });

    if (!res.ok) {
      throw new Error(`Signup failed: ${res.status}`);
    }

    return await res.json();
  } catch (err) {
    console.error('Error during signup:', err);
    throw err;
  }
}

/**
 * Log in a user
 */
export async function login(username: string, password: string): Promise<User> {
  try {
    const res = await fetch(`${API_BASE_URL}/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password }),
    });

    if (!res.ok) {
      throw new Error(`Login failed: ${res.status}`);
    }

    return await res.json();
  } catch (err) {
    console.error('Error during login:', err);
    throw err;
  }
}

// ---------- DATA FETCHING FUNCTIONS ----------

/**
 * Fetch all recipes from the backend
 */
export async function fetchRecipes(): Promise<Recipe[]> {
  try {
    const res = await fetch(`${API_BASE_URL}/recipes`);
    if (!res.ok) throw new Error(`Failed to fetch recipes: ${res.status}`);
    return await res.json();
  } catch (err) {
    console.error('Error fetching recipes:', err);
    throw err;
  }
}

/**
 * Fetch all registered users (for admin/UserList page)
 */
export async function fetchUsers(): Promise<User[]> {
  try {
    const res = await fetch(`${API_BASE_URL}/users`);
    if (!res.ok) throw new Error(`Failed to fetch users: ${res.status}`);
    return await res.json();
  } catch (err) {
    console.error('Error fetching users:', err);
    throw err;
  }
}
