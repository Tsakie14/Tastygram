import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import { useRecipeContext } from '../context/RecipeContext';
import { v4 as uuidv4 } from 'uuid';
const categories = ['Italian', 'Indian', 'Chinese', 'Mexican', 'American', 'Other'];
const UploadRecipeForm = () => {
    const { addRecipe, user } = useRecipeContext();
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [category, setCategory] = useState(categories[0]);
    const [author, setAuthor] = useState(user ? user.username : '');
    const [ingredients, setIngredients] = useState('');
    const [steps, setSteps] = useState('');
    const [imageFile, setImageFile] = useState(null);
    const [imagePreview, setImagePreview] = useState(null);
    const handleImageChange = (e) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            setImageFile(file);
            const reader = new FileReader();
            reader.onload = () => setImagePreview(reader.result);
            reader.readAsDataURL(file); // convert to Base64 for preview and storage
        }
    };
    
    const handleSubmit = async (e) => {
  e.preventDefault();

  if (!title || !description || !author || !ingredients || !steps) {
    alert('Please fill in all required fields.');
    return;
  }

  const formData = new FormData();
  formData.append("title", title);
  formData.append("description", description);
  formData.append("category", category);
  formData.append("author", author);
  formData.append("ingredients", ingredients);
  formData.append("steps", steps);
  if (imageFile) formData.append("image", imageFile);

  try {
    const res = await fetch("http://localhost/tastygram-backend/save_recipe.php", {
      method: "POST",
      body: formData,
    });

    const data = await res.json();
    console.log("Server response:", data);

    if (data.success) {
      alert("Recipe saved successfully!");
      setTitle('');
      setDescription('');
      setCategory(categories[0]);
      setIngredients('');
      setSteps('');
      setImageFile(null);
      setImagePreview(null);
    } else {
      alert(data.message || "An error occurred while saving the recipe.");
    }
  } catch (error) {
    console.error("Error uploading recipe:", error);
    alert("An error occurred while saving the recipe.");
  }
};


        const newRecipe = {
            id: uuidv4(),
            title: title.trim(),
            description: description.trim(),
            category,
            author: author.trim(),
            ingredients: ingredients
                .split(',')
                .map((ing) => ing.trim())
                .filter((ing) => ing.length > 0),
            steps: steps.trim(),
            imageUrl: imagePreview || '', // store the Base64 image
        };
        addRecipe(newRecipe);
        // Reset form
        setTitle('');
        setDescription('');
        setCategory(categories[0]);
        setIngredients('');
        setSteps('');
        setImageFile(null);
        setImagePreview(null);
    };
    if (!user) {
        return _jsx("p", { children: "Please log in to upload a recipe." });
    }
    return (_jsxs("form", { onSubmit: handleSubmit, style: styles.form, children: [_jsx("h2", { children: "Upload a New Recipe" }), _jsxs("label", { children: ["Title:", _jsx("br", {}), _jsx("input", { type: "text", value: title, onChange: (e) => setTitle(e.target.value), required: true, style: styles.input })] }), _jsxs("label", { children: ["Description:", _jsx("br", {}), _jsx("textarea", { value: description, onChange: (e) => setDescription(e.target.value), required: true, rows: 2, style: styles.textarea })] }), _jsxs("label", { children: ["Category:", _jsx("br", {}), _jsx("select", { value: category, onChange: (e) => setCategory(e.target.value), style: styles.select, children: categories.map((cat) => (_jsx("option", { value: cat, children: cat }, cat))) })] }), _jsxs("label", { children: ["Ingredients (comma separated):", _jsx("br", {}), _jsx("textarea", { value: ingredients, onChange: (e) => setIngredients(e.target.value), required: true, rows: 3, style: styles.textarea })] }), _jsxs("label", { children: ["Steps:", _jsx("br", {}), _jsx("textarea", { value: steps, onChange: (e) => setSteps(e.target.value), required: true, rows: 4, style: styles.textarea })] }), _jsxs("label", { children: ["Upload Image:", _jsx("br", {}), _jsx("input", { type: "file", accept: "image/*", onChange: handleImageChange })] }), imagePreview && (_jsx("div", { style: { margin: '0.5rem 0' }, children: _jsx("img", { src: imagePreview, alt: "Preview", style: { maxWidth: '100%', borderRadius: 8 } }) })), _jsx("button", { type: "submit", style: styles.button, children: "Add Recipe" })] }));
;
const styles = {
    form: { maxWidth: '500px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '1rem' },
    input: { width: '100%', padding: '8px', fontSize: '1rem' },
    select: { width: '100%', padding: '8px', fontSize: '1rem' },
    textarea: { width: '100%', padding: '8px', fontSize: '1rem', resize: 'vertical' },
    button: { padding: '10px', fontSize: '1.1rem', backgroundColor: '#4CAF50', color: 'white', border: 'none', cursor: 'pointer', borderRadius: '4px' },
};
export default UploadRecipeForm;
