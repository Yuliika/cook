import React, { useState } from 'react';
import './Breakfast.css';

function Breakfast() {
  // Стан для модального вікна
  const [modalData, setModalData] = useState(null);

  // Дані рецептів — прибрано перші слейші (/), щоб шляхи стали відносними
  const recipes = [
    { id: 'pancake', title: 'ПАНКЕЙКИ', type: 'breakfast', img: 'img/pancakes.jpg', fullTitle: 'Пишні Панкейки', ingredients: '200мл молока, 1 яйце, 1.5 склянки борошна, 2 ст.л. цукру, 1 ч.л. розпушувача.', method: 'Змішайте сухі інгредієнти, додайте молоко та яйце. Смажте на сухій сковорідці.' },
    { id: 'shakshuka', title: 'ШАКШУКА', type: 'breakfast', img: 'img/shakshuka.jpg', fullTitle: 'Шакшука', ingredients: '2 яйця, 2 помідори, перець, цибуля, спеції.', method: 'Обсмажте овочі, вбийте яйця та готуйте під кришкою.' },
    { id: 'toast', title: 'ТОСТИ', type: 'breakfast', img: 'img/toasts.jpg', fullTitle: 'Французькі тости', ingredients: 'Батон, 1 яйце, 50мл молока, кориця, мед.', method: 'Вмочіть хліб у суміш і обсмажте до золотої скоринки.' },
    { id: 'avocado', title: 'АВОКАДО-ТОСТ', type: 'breakfast', img: 'img/avocado.jpg', fullTitle: 'Авокадо-тост', ingredients: 'Хліб, авокадо, яйце пашот, лимон.', method: 'Розімніть авокадо, намажте на хліб, зверху яйце.' },
    { id: 'granola', title: 'ГРАНОЛА', type: 'breakfast', img: 'img/granola.jpg', fullTitle: 'Гранола з йогуртом', ingredients: 'Гранола, йогурт, ягоди, горіхи.', method: 'Викладіть шарами йогурт та гранолу, додайте ягоди.' }
  ];

  return (
    <div className="breakfast-page">
      <section className="breakfast-hero">
        <span className="emoji">🥐</span>
        <h1>Сніданки, що надихають</h1>
        <p>Почніть свій день зі смаком та енергією</p>
      </section>

      <section className="recipe-grid">
        {/* Використання циклу (map) для виведення карток */}
        {recipes.map((recipe) => (
          <div key={recipe.id} className="recipe-card">
            <div className="recipe-image-container">
              {/* Тут додано process.env.PUBLIC_URL для автоматичного формування правильного шляху на GitHub */}
              <img 
                src={recipe.img} 
                alt={recipe.title} 
                className="recipe-image" 
              />
            </div>
            <h3 className="recipe-title">{recipe.title}</h3>
            <button className="recipe-btn" onClick={() => setModalData(recipe)}>
              Рецепт
            </button>
          </div>
        ))}
      </section>

      {/* Модальне вікно (з'являється тільки якщо modalData не порожній) */}
      {modalData && (
        <div className="modal" style={{display: 'block'}}>
          <div className="modal-content">
            <span className="close-btn" onClick={() => setModalData(null)}>&times;</span>
            <h2>{modalData.fullTitle}</h2>
            <p><strong>Інгредієнти:</strong> {modalData.ingredients}</p>
            <p><strong>Приготування:</strong> {modalData.method}</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default Breakfast;