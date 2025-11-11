// src/index.tsx
import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import { RecipeProvider } from './context/RecipeContext'; // ✅ Import your context provider

// Get the container element
const container = document.getElementById('root');

if (container) {
  const root = createRoot(container);
  root.render(
    <React.StrictMode>
      {/* ✅ Wrap the whole app with RecipeProvider */}
      <RecipeProvider>
        <App />
      </RecipeProvider>
    </React.StrictMode>
  );
} else {
  console.error("❌ Root element not found. Make sure <div id='root'></div> exists in index.html");
}

