import React, { useState } from 'react';
import './Cold.css';

function Cold() {
  const [modalData, setModalData] = useState(null);

  const recipes = [
    { id: 'caprese', title: 'КАПРЕЗЕ', type: 'cold', img: 'img/caprese.jpg', fullTitle: 'Салат Капрезе', ingredients: 'Томати, сир Моцарела, свіжий базилік, оливкова олія, бальзамічний оцет.', method: 'Наріжте томати та моцарелу кружечками. Викладіть по черзі, додайте листя базиліку. Полийте олією та соусом.' },
    { id: 'bruschetta', title: 'БРУСКЕТИ', type: 'cold',  img: 'img/bruschetta.jpg', fullTitle: 'Брускети з лососем', ingredients: 'Багет, слабосолений лосось, вершковий сир, кріп, лимонний сік.', method: 'Підсушіть скибочки багета. Намажте сиром, викладіть шматочки риби. Посипте кропом та збризніть лимоном.' },
    { id: 'hummus', title: 'ХУМУС', type: 'cold',  img: 'img/hummus.jpg', fullTitle: 'Домашній хумус', ingredients: 'Консервований нут, тахіні, оливкова олія, часник, сік лимона.', method: 'Збийте в блендері всі інгредієнти до однорідності. При подачі полийте олією та посипте паприкою.' },
    { id: 'tartare', title: 'ТАРТАР', type: 'cold',  img: 'img/tartare.jpg', fullTitle: 'Тартар із яловичини', ingredients: 'Свіжа яловича вирізка, каперси, корнішони, червона цибуля, яєчний жовток.', method: 'Дуже дрібно наріжте м\'ясо та овочі. Змішайте, додайте спеції. Зверху викладіть жовток.' },
    { id: 'rolls', title: 'РУЛЕТИКИ', type: 'cold',  img: 'img/ham-rolls.jpg', fullTitle: 'Рулетики з шинки', ingredients: 'Шинка, плавлений сир, часник, майонез, зелень.', method: 'Змішайте натертий сир із часником та майонезом. Намажте на шинку, загорніть рулетиком.' },
    { id: 'caesar', title: 'ЦЕЗАР', type: 'cold',  img: 'img/caesar.jpg', fullTitle: 'Салат Цезар', ingredients: 'Салат, куряче філе, сухарики, Пармезан, соус Цезар.', method: 'Викладіть салат, обсмажену курку та сухарики. Полийте соусом та посипте сиром.' }
  ];

  return (
    <div className="cold-page">
      <section className="cold-hero">
        <span className="emoji">🥗</span>
        <h1>Холодні закуски</h1>
        <p>Свіжість та легкість у кожній страві</p>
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

export default Cold;