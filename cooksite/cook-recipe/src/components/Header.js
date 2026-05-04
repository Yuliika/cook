import React from 'react';
import { Link } from 'react-router-dom'; // Важливо!
import './Header.css';

const Header = () => {
  return (
    <header className="header">
      <div className="logo">КНИГА РЕЦЕПТІВ</div>
      
      <div className="nav-group">
        <nav className="nav">
          <Link to="/" className="nav-button">Головна</Link>
          
          <div className="dropdown">
            <button className="dropbtn">Категорії</button>
            <div className="dropdown-content">
              {/* Тепер використовуємо Link to="/breakfast" */}
              <Link to="/breakfast">Сніданки</Link>
              <Link to="/lunch">Обіди</Link>
              <Link to="/desserts">Десерти</Link>
              <Link to="/cold">Холодне</Link>
              <Link to="/drinks">Напої</Link>
            </div>
          </div>
          
          <a href="#comments" className="nav-button">Коментарі</a>
        </nav>
    
        <div className="dropdown profile-dropdown">
          <button className="dropbtn">Профіль</button>
          <div className="dropdown-content">
  <Link to="/profile">Увійти</Link> 
  <Link to="/profile">Зареєструватися</Link>
</div>
        </div>
      </div>
    </header>
  );
};

export default Header;