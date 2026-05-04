import React, { useState } from 'react';
import './Lunch.css';

function Lunch() {
  // Стан для модального вікна
  const [modalData, setModalData] = useState(null);

  // Дані рецептів для обідів
  const recipes = [
    { id: 'mushroom', title: 'ГРИБНИЙ КРЕМ-СУП', type: 'lunch', img: 'img/mushroom-soup.jpg', fullTitle: 'Грибний Крем-суп', ingredients: '500г печериць, 200мл вершків, 2 картоплини, цибуля, вершкове масло.', method: 'Обсмажте гриби з цибулею, зваріть картоплю. Збийте все блендером, додайте вершки та прогрійте.' },
    { id: 'carbonara', title: 'ПАСТА КАРБОНАРА',type: 'lunch', img: 'img/carbonara.jpg', fullTitle: 'Паста Карбонара', ingredients: 'Спагеті, бекон, 2 жовтки, сир Пармезан, чорний перець.', method: 'Відваріть пасту. Обсмажте бекон. Змішайте жовтки з сиром. З\'єднайте все разом.' },
    { id: 'chicken', title: 'МЕДОВА КУРКА', type: 'lunch', img: 'img/honey-chicken.jpg', fullTitle: 'Медова курка', ingredients: 'Куряче філе, 2 ст.л. меду, 1 ст.л. гірчиці, соєвий соус, часник.', method: 'Замаринуйте філе на 20 хв. Обсмажте на сковорідці або запечіть у духовці до готовності.' },
    { id: 'greek', title: 'ГРЕЦЬКИЙ САЛАТ', type: 'lunch', img: 'img/greek-salad.jpg', fullTitle: 'Грецький салат', ingredients: 'Огірки, томати, болгарський перець, сир Фета, оливки, оливкова олія.', method: 'Наріжте овочі кубиками, додайте оливки та Фету. Полийте олією та посипте орегано.' },
    { id: 'salmon', title: 'ЛОСОСЬ З БРОКОЛІ', type: 'lunch', img: 'img/salmon.jpg', fullTitle: 'Лосось з броколі', ingredients: 'Стейк лосося, броколі, лимон, спеції для риби, оливкова олія.', method: 'Посипте рибу спеціями, збризніть лимоном. Готуйте на парі разом із броколі 15-20 хвилин.' },
    { id: 'lasagna', title: 'ЛАЗАНЬЯ', type: 'lunch', img: 'img/lasagna.jpg', fullTitle: 'Лазанья', ingredients: 'Листи лазаньї, фарш, соус Болоньєзе, соус Бешамель, сир Моцарела.', method: 'Викладайте шарами: листи, фарш, соус. Запікайте 40 хвилин при 180°C.' }
  ];

  return (
    <div className="lunch-page">
      <section className="lunch-hero">
        <span className="emoji">🍝</span>
        <h1>Обіди, що дарують сили</h1>
        <p>Смачні домашні страви, які хочеться повторити</p>
      </section>

      <section className="recipe-grid">
        {recipes.map((recipe) => (
          <div key={recipe.id} className="recipe-card">
            <div className="recipe-image-container">
              <img src={recipe.img} alt={recipe.title} className="recipe-image" />
            </div>
            <h3 className="recipe-title">{recipe.title}</h3>
            <button className="recipe-btn" onClick={() => setModalData(recipe)}>
              Рецепт
            </button>
          </div>
        ))}
      </section>

      {/* Модальне вікно */}
      {modalData && (
        <div className="modal" style={{display: 'block'}} onClick={() => setModalData(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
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

export default Lunch;