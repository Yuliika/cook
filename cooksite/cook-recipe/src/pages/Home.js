import React, { useState } from 'react';
import './Home.css';
import RecipeCard from '../components/RecipeCard';
import CommentList from '../components/CommentList';
import AddRecipeForm from '../components/AddRecipeForm';
const Home = () => {
  const [filter, setFilter] = useState('all');
  const [activeModal, setActiveModal] = useState(null);
  // Стан для пошуку
  const [searchQuery, setSearchQuery] = useState('');
  // Стан для коментарів (початкові дані)
  const [comments, setComments] = useState([
    { id: 1, name: 'Марина', text: 'Спробувала приготувати сирники — вийшли дуже пухкі!' },
    { id: 2, name: 'Андрій', text: 'Борщ — просто вогонь!' }
  ]);
  const [showComments, setShowComments] = useState(true);

  const [recipes, setRecipes] = useState([
    { id: 'sirnyky', title: 'СИРНИКИ', type: 'breakfast', img: 'img/sirniky.png', info: '500г сиру, 1 яйце, 3 ст.л. борошна...', prep: 'Змішати та обсмажити.'},
    { id: 'crab', title: 'КРАБОВИЙ САЛАТ', type: 'cold',  img: 'img/crab.png', info: 'Крабові палички, кукурудза, яйця...', prep: 'Наріжте та заправте майонезом.'  },
    { id: 'borch', title: 'БОРЩ', type: 'lunch', img: 'img/borch.png', info: 'М\'ясо, буряк, капуста...', prep: 'Зваріть бульйон, додайте овочі.' }
]);
const filteredRecipes = recipes.filter(recipe => {
  // Перевіряємо категорію
  const matchesCategory = filter === 'all' || recipe.type === filter;
  // Перевіряємо пошук за назвою
  const matchesSearch = recipe.title.toLowerCase().includes(searchQuery.toLowerCase());
  
  return matchesCategory && matchesSearch;
});

  const handleAddComment = (e) => {
    e.preventDefault();
    const name = e.target.name.value;
    const text = e.target.text.value;
    if (name && text) {
      setComments([{ id: Date.now(), name, text }, ...comments]);
      e.target.reset();
    }
  };
  const addNewRecipe = (newCard) => {
    setRecipes([newCard, ...recipes]);
  };

  return (
    <main>
      {/* Hero Section */}
      <section className="hero-section">
        <h1>Смак Твоїх Перемог</h1>
        <p>Найкращі домашні рецепти, перевірені часом</p>
        <a href="#recipes" className="hero-btn">До рецептів ↓</a>
      </section>

      {/* Пошук */}
      <div style={{ textAlign: 'center', margin: '20px 0' }}>
        <input 
          type="text" 
          placeholder="Швидкий пошук..." 
          className="search-input"
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>
      <section style={{ padding: '20px' }}>
    <AddRecipeForm onAdd={addNewRecipe} />
  </section>
  <div className="category-filters" style={{ display: 'flex', justifyContent: 'center', gap: '15px', marginBottom: '30px' }}>
      <button 
        onClick={() => setFilter('all')} 
        className={`action-btn ${filter === 'all' ? 'btn-dark-brown' : 'btn-light-beige'}`}
      >
        Усі
      </button>
      
      <button 
        onClick={() => setFilter('breakfast')} 
        className={`action-btn ${filter === 'breakfast' ? 'btn-dark-brown' : 'btn-light-beige'}`}
      >
        Сніданки
      </button>
      
      <button 
        onClick={() => setFilter('lunch')} 
        className={`action-btn ${filter === 'lunch' ? 'btn-dark-brown' : 'btn-light-beige'}`}
      >
        Обіди
      </button>

      <button 
        onClick={() => setFilter('cold')} 
        className={`action-btn ${filter === 'cold' ? 'btn-dark-brown' : 'btn-light-beige'}`}
      >
        Холодне
      </button>
    </div>

      {/* Рецепти */}
      <section id="recipes" className="recipe-grid">
  {filteredRecipes.map((recipe, index) => (
    <RecipeCard 
      key={recipe.id} 
      recipe={recipe} 
      index={index} 
      onOpen={setActiveModal} 
    />
  ))}
</section>

      {/* Коментарі */}
      <div style={{ textAlign: 'center', margin: '30px 0' }}>
  <button 
    onClick={() => setShowComments(!showComments)} 
    className="action-btn btn-dark-brown"
  >
    {showComments ? "Приховати коментарі" : "Показати коментарі"}
  </button>
</div>

      {showComments && (
        <section id="comments" className="comments-section">
          <form onSubmit={handleAddComment} className="comment-form">
            <input name="name" placeholder="Ваше ім'я" required />
            <textarea name="text" placeholder="Ваш відгук..." required></textarea>
            <button type="submit" className="recipe-btn" style={{ position: 'static', width: '200px' }}>Відправити</button>
          </form>
          <div className="comments-list">
          <CommentList comments={comments} />
          </div>
        </section>
      )}

      {/* Модалка */}
      {activeModal && (
        <div className="modal" style={{ display: 'block' }} onClick={() => setActiveModal(null)}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <span className="close-btn" onClick={() => setActiveModal(null)}>&times;</span>
            <h2>{activeModal.title}</h2>
            <p><strong>Інгредієнти:</strong> {activeModal.info}</p>
            <p><strong>Приготування:</strong> {activeModal.prep}</p>
          </div>
        </div>
      )}
    </main>
  );
};

export default Home;