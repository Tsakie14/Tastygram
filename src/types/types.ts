// 👤 User type — represents a registered user
export interface User {
  id: string;             // e.g., '1', '2', etc.
  username: string;
  password: string;
}

// 🍽️ Recipe type — represents a recipe entry
export interface Recipe {
  id: string;
  title: string;
  description: string;
  category: string;       // e.g., "Dessert", "Main Course"
  imageUrl: string;
  ingredients: string[];
  steps: string[];        // each step as a separate string
  author: string;         // username or user ID of author
  reviews?: Review[];     // optional list of reviews
}

// ⭐ Review type — represents a recipe review
export interface Review {
  id: string;
  username: string;       // who left the review
  comment: string;
  rating: number;         // typically 1–5
  timestamp?: string;     // optional
}

// 🧩 Re-exports for convenience
export type { User as TUser, Recipe as TRecipe, Review as TReview };
