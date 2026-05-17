import React, { useState, useEffect } from 'react';
import './Home.css';
import RecipeCard from '../components/RecipeCard';
import CommentList from '../components/CommentList';
import AddRecipeForm from '../components/AddRecipeForm';
import { db, auth } from '../firebase'; 
import { collection, getDocs, addDoc } from "firebase/firestore";

const Home = () => {
  const [filter, setFilter] = useState('all');
  const [activeModal, setActiveModal] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [showComments, setShowComments] = useState(true);
  const [recipes, setRecipes] = useState([]);
  const [comments, setComments] = useState([
    { id: 1, name: 'Марина', text: 'Спробувала приготувати сирники – вийшли дуже пухкі!' },
    { id: 2, name: 'Андрій', text: 'Борщ – просто вогонь!' }
  ]);

  // 1. Завантаження рецептів з бази (з фільтрацією приватних)
  useEffect(() => {
    const fetchRecipes = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, "recipes"));
        const allData = querySnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }));

        const filtered = allData.filter(recipe => {
          const isPublic = !recipe.userId; 
          const isMine = auth.currentUser && recipe.userId === auth.currentUser.uid;
          return isPublic || isMine;
        });

        setRecipes(filtered);
      } catch (error) {
        console.error("Помилка завантаження рецептів: ", error);
      }
    };

    fetchRecipes();
  }, [auth.currentUser]); 

  // 2. Функція додавання нового рецепту в базу
  const addNewRecipe = async (newCard) => {
    try {
      if (!auth.currentUser) {
        alert("Будь ласка, увійдіть в систему!");
        return;
      }

      const docRef = await addDoc(collection(db, "recipes"), {
        ...newCard,
        userId: auth.currentUser.uid
      });

      setRecipes([{ id: docRef.id, ...newCard, userId: auth.currentUser.uid }, ...recipes]);
      alert("Рецепт додано успішно!");
    } catch (error) {
      console.error("Помилка додавання:", error);
    }
  };

  const handleAddComment = (e) => {
    e.preventDefault();
    const name = e.target.name.value;
    const text = e.target.text.value;
    if (name && text) {
      setComments([{ id: Date.now(), name, text }, ...comments]);
      e.target.reset();
    }
  };

  // 3. Логіка фільтрації кнопок та пошуку
  const filteredRecipes = recipes.filter(recipe => {
    const matchesCategory = filter === 'all' || recipe.type === filter;
    const matchesSearch = recipe.title?.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });
  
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
  {/* Перевіряємо: якщо є користувач (auth.currentUser), показуємо форму */}
  {auth.currentUser ? (
    <AddRecipeForm onAdd={addNewRecipe} />
  ) : (
    /* Якщо користувача немає — показуємо підказку */
    <div style={{ textAlign: 'center', color: '#5d4037', fontWeight: 'bold' }}>
      <p>Авторизуйтесь у профілі, щоб мати можливість додавати власні рецепти! 👩‍🍳</p>
    </div>
  )}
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