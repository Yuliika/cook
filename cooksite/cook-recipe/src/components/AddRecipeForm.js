import React, { useState } from 'react';

const AddRecipeForm = ({ onAdd }) => {
  const [title, setTitle] = useState('');
  const [ingredients, setIngredients] = useState('');
  const [method, setMethod] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title || !ingredients) {
      alert("Будь ласка, заповніть хоча б назву та інгредієнти!");
      return;
    }

    // Створюємо об'єкт нового рецепту
    const newRecipe = {
      id: Date.now(), // Унікальний ID через час
      title: title.toUpperCase(),
      fullTitle: title,
      img: 'img/default.jpg', // Стандартна картинка, якщо немає своєї
      ingredients: ingredients,
      method: method
    };

    onAdd(newRecipe); // Передаємо рецепт вгору (у список)
    
    // Очищаємо поля
    setTitle('');
    setIngredients('');
    setMethod('');
  };

  return (
    <div className="add-recipe-container" style={{ background: '#fff', padding: '30px', borderRadius: '15px', marginBottom: '40px', boxShadow: '0 4px 10px rgba(0,0,0,0.1)' }}>
      <h2 style={{ color: '#8B5A2B', textAlign: 'center' }}>Додати свій кулінарний шедевр</h2>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        <input 
          className="profile-input" 
          placeholder="Назва страви (напр. Омлет)" 
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <textarea 
          className="profile-input" 
          placeholder="Інгредієнти" 
          rows="3"
          value={ingredients}
          onChange={(e) => setIngredients(e.target.value)}
        />
        <textarea 
          className="profile-input" 
          placeholder="Спосіб приготування" 
          rows="4"
          value={method}
          onChange={(e) => setMethod(e.target.value)}
        />
        <button type="submit" className="action-btn btn-dark-brown" style={{ width: '100%' }}>
          Додати рецепт на сайт
        </button>
      </form>
    </div>
  );
};

export default AddRecipeForm;