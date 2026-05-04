import React from 'react';
import { Link } from 'react-router-dom';
import './Profile.css';

const Profile = () => {
  return (
    <div className="profile-container">
      <div className="login-box">
        <h2 className="profile-title">Вхід до кабінету</h2>
        <form className="profile-form">
          <input 
            type="email" 
            placeholder="Електронна пошта" 
            className="profile-input" 
          />
          <input 
            type="password" 
            placeholder="Пароль" 
            className="profile-input" 
          />
          <button type="button" className="action-btn btn-dark-brown" style={{ width: '100%' }}>
            Увійти
          </button>
        </form>
        <p className="back-link">
          <Link to="/">← Назад на головну</Link>
        </p>
      </div>
    </div>
  );
};

export default Profile;