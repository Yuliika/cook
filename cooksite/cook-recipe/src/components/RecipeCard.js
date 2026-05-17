import React from 'react';

const RecipeCard = ({ recipe, onOpen, index }) => {
  // Логіка визначення кольору (як була в твоєму JS)
  const isEven = index % 2 === 0;
  
  return (
    <div className="recipe-card" style={{ 
      backgroundColor: isEven ? "#e0e0e0" : "#ffffff",
      border: isEven ? "2px solid #8B5A2B" : "2px solid transparent"
    }}>
      <div className="recipe-image-container">
        <img src={recipe.img}  alt={recipe.title} className="recipe-image" />
      </div>
      <h3 className="recipe-title">
        {recipe.title} {recipe.title.length > 12 && <span className="rec-tag">(Рекомендовано)</span>}
      </h3>
      <button className="recipe-btn" onClick={() => onOpen(recipe)}>Рецепт</button>
    </div>
  );
};

export default RecipeCard;