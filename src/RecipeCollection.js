import React, { useEffect, useState } from "react";
import "./RecipeCollection.css";

const RecipeCollection = () => {
  const [recipes, setRecipes] = useState([]);

  useEffect(() => {
    fetch("https://dummyjson.com/recipes")
      .then((res) => res.json())
      .then((data) => setRecipes(data.recipes))
      .catch((err) => console.error("Error fetching recipes:", err));
  }, []);

  return (
    <div className="container">
      <h1 className="title">Recipe Collection</h1>

      {recipes.map((recipe) => (
        <div key={recipe.id} className="recipe-card">
          <img src={recipe.image} alt={recipe.name} className="recipe-image" />

          <div className="recipe-content">
            <h2>{recipe.name}</h2>

            <div className="recipe-meta">
              <strong>Prep:</strong> {recipe.prepTimeMinutes} min |{" "}
              <strong>Cook:</strong> {recipe.cookTimeMinutes} min |{" "}
              <strong>Servings:</strong> {recipe.servings} |{" "}
              <strong>Cuisine:</strong> {recipe.cuisine} |{" "}
              <strong>Rating:</strong> {recipe.rating} ⭐
            </div>

            <h4>Ingredients:</h4>
            <ul>
              {recipe.ingredients.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>

            <h4>Instructions:</h4>
            <ol>
              {recipe.instructions.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ol>

            <div className="tags">
              {recipe.tags.map((tag, idx) => (
                <span key={idx} className="tag">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default RecipeCollection;
