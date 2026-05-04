import React, { useState } from 'react';
import './Drinks.css';

function Drinks() {
  // Стан для керування модальним вікном
  const [modalData, setModalData] = useState(null);

  // Масив об'єктів із рецептами напоїв
  const recipes = [
    { id: 'lemonade', title: 'ЛИМОНАД', type: 'drsnks',  img: 'img/lemonade.jpg', fullTitle: 'Домашній Лимонад', ingredients: '3 лимони, 1 літр газованої води, 3 ст.л. меду або цукру, м\'ята, лід.', 
method: 'Вичавіть сік з лимонів, змішайте з цукром. Додайте холодну газовану воду, м\'яту та лід.' 
    },
    { id: 'glace', title: 'КАВА ГЛЯСЕ',type: 'drsnks',   img: 'img/glace.jpg', fullTitle: 'Кава Глясе', ingredients: '150мл міцної кави, 1 кулька ванільного морозива, тертий шоколад.', 
      method: 'Зваріть каву та дайте їй охолонути. У склянку з кавою викладіть кульку морозива та посипте шоколадом.' 
    },
    { id: 'smoothie', title: 'СМУЗІ',type: 'drsnks',   img: 'img/smoothie.jpg', fullTitle: 'Полуничне Смузі', ingredients: '200г полуниці, 1 банан, 150мл йогурту або молока.', 
      method: 'Помістіть усі інгредієнти в блендер та збийте до однорідної консистенції.' 
    },
    { id: 'chocolate', title: 'ШОКОЛАД',type: 'drsnks',   img: 'img/chocolate.jpg', fullTitle: 'Гарячий Шоколад', ingredients: '200мл молока, 50г чорного шоколаду, дрібка кориці, маршмелоу.', 
      method: 'Нагрійте молоко, додайте шоколад. Помішуйте до розчинення. Прикрасьте маршмелоу.' 
    },
    { id: 'mohito', title: 'МОХІТО',type: 'drsnks',  img: 'img/mohito.jpg', fullTitle: 'Безалкогольний Мохіто', ingredients: 'Половина лайма, м\'ята, 1 ст.л. цукру, спрайт або газована вода, лід.', 
      method: 'Розітріть м\'яту з цукром та лаймом. Доверху наповніть льодом і залийте спрайтом.' 
    }
  ];

  return (
    <div className="drinks-page">
      <section className="drinks-hero">
        <span className="emoji">🍹</span>
        <h1>Освіжаючі напої</h1>
        <p>Смак та бадьорість у кожній склянці</p>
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

      {/* Модальне вікно з логікою закриття по фону */}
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

export default Drinks;