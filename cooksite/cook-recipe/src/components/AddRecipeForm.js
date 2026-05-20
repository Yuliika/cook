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


    const token = localStorage.getItem('token');

    // Створюємо  новий рецепт 
    const newRecipe = {
      title: title.toUpperCase(),
      fullTitle: title,
      type: 'user-recipe',
      img: 'img/default.jpg',
      ingredients: ingredients,
      method: method
    };

    // 2. Робимо POST-запит до сервера для збереження в SQLite
    fetch('/api/recipes', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify(newRecipe)
    })
    .then((res) => {
      if (res.status === 201) {
        return res.json();
      } else if (res.status === 401) {
        throw new Error("Ви не авторизовані! Будь ласка, увійдіть в акаунт або зареєструйтеся.");
      } else {
        throw new Error("Помилка при збереженні рецепту на сервері.");
      }
    })
    .then((savedRecipe) => {
      // Якщо сервер успішно зберіг у базу, передаємо оновлений рецепт вгору у список
      if (onAdd) {
        onAdd(savedRecipe);
      }
      
      alert("Рецепт успішно збережено у ваш особистий список баз даних!");

      // Очищаємо поля форми
      setTitle('');
      setIngredients('');
      setMethod('');
    })
    .catch((err) => {
      alert(err.message);
      console.error("Помилка:", err);
    });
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