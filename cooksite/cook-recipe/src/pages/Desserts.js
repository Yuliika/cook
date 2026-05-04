import React, { useState } from 'react';
import './Desserts.css';

function Desserts() {
  // Стан для керування модальним вікном
  const [modalData, setModalData] = useState(null);

  // Масив об'єктів із рецептами десертів
  const recipes = [
    { id: 'tiramisu', title: 'ТІРАМІСУ', type: 'dessert', img: 'img/tiramisu.jpg', fullTitle: 'Класичне Тірамісу', ingredients: 'Савоярді, маскарпоне, кава, какао, яйця, цукор.', method: 'Збийте крем з маскарпоне. Вмочуйте печиво в каву, викладайте шарами з кремом. Посипте какао.' },
    { id: 'cheesecake', title: 'ЧИЗКЕЙК', type: 'dessert', img: 'img/cheesecake.jpg', fullTitle: 'Чизкейк Нью-Йорк', ingredients: 'Пісочне печиво, вершковий сир (Філадельфія), вершки, цукор, яйця.', method: 'Зробіть основу з печива. Змішайте сир з іншими інгредієнтами, вилийте на основу та запікайте на водяній бані.' },
    { id: 'fondant', title: 'ФОНДАН', type: 'dessert', img: 'img/fondant.jpg', fullTitle: 'Шоколадний фондан', ingredients: 'Чорний шоколад, вершкове масло, борошно, яйця, цукор.', method: 'Розтопіть шоколад з маслом. Змішайте з яйцями та борошном. Запікайте рівно 8-10 хвилин при 200°C.' },
    { id: 'sorbet', title: 'СОРБЕТ', type: 'dessert', img: 'img/sorbet.jpg', fullTitle: 'Ягідний сорбет', ingredients: '500г заморожених ягід, 100г цукрової пудри, 1 ст.л. лимонного соку.', method: 'Збийте ягоди у блендері. Поставте в морозилку на 2 години, помішуючи кожні 30 хвилин.' },
    { id: 'macarons', title: 'МАКАРУНИ', type: 'dessert', img: 'img/macarons.jpg', fullTitle: 'Французькі Макаруни', ingredients: 'Мигдалеве борошно, яєчні білки, барвник, ганаш для начинки.', method: 'Збийте білки, змішайте з борошном. Висадіть кружечки, підсушіть і випікайте 12-15 хв при 150°C.' },
    { id: 'strudel', title: 'ШТРУДЕЛЬ', type: 'dessert', img: 'img/strudel.jpg', fullTitle: 'Яблучний штрудель', ingredients: 'Листкове тісто, 3 яблука, родзинки, кориця, цукор.', method: 'Викладіть начинку на тісто, згорніть рулетом і запікайте 30-35 хвилин при 180°C.' }
  ];

  return (
    <div className="desserts-page">
      <section className="desserts-hero">
        <span className="emoji">🍰</span>
        <h1>Солодкі моменти</h1>
        <p>Десерти, які роблять життя яскравішим</p>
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

      {/* Модальне вікно (логіка з Home та Lunch) */}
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

export default Desserts;