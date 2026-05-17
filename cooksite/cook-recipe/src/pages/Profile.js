import React, { useState, useEffect } from 'react';

const Profile = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState(''); 
  const [userEmail, setUserEmail] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      setUserEmail(localStorage.getItem('userEmail') || 'Користувач');
    }
  }, []);

  const handleSignUp = async () => {
    if (!email || !password) {
      alert("Заповніть email та пароль!");
      return;
    }

    try {
      const response = await fetch('/api/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email,
          password,
          name: name || email.split('@')[0], 
        }),
      });

      const data = await response.json();

      if (response.status === 201 && data.token) {
        //ТОКЕН В ПАМ'ЯТЬ БРАУЗЕРА!
        localStorage.setItem('token', data.token);
        localStorage.setItem('userEmail', email);
        
        setUserEmail(email);
        alert("Реєстрація успішна! Токен збережено в localStorage.");
      } else {
        alert("Помилка реєстрації: " + data.error);
      }
    } catch (error) {
      alert("Помилка з'єднання з сервером: " + error.message);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('userEmail');
    setUserEmail(null);
    alert("Ви вийшли з системи.");
  };

  return (
    <div style={{ padding: '50px', textAlign: 'center' }}>
      {userEmail ? (
        <div>
          <h2>Привіт, {userEmail}!</h2>
          <p style={{ color: 'green' }}>✓ Ви успішно авторизовані через JWT-токен.</p>
          <button onClick={handleLogout} className="action-btn btn-dark-brown">Вийти</button>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', maxWidth: '300px', margin: '0 auto' }}>
          <h2>Вхід / Реєстрація (SQLite + JWT)</h2>
          
          <input 
            type="text" 
            placeholder="Ваше ім'я (для реєстрації)" 
            onChange={(e) => setName(e.target.value)} 
            className="profile-input" 
          />
          <input 
            type="email" 
            placeholder="Email" 
            onChange={(e) => setEmail(e.target.value)} 
            className="profile-input" 
          />
          <input 
            type="password" 
            placeholder="Пароль" 
            onChange={(e) => setPassword(e.target.value)} 
            className="profile-input" 
          />
          
          <button onClick={handleSignUp} className="action-btn btn-dark-brown" style={{ width: '100%' }}>
            Створити акаунт та отримати токен
          </button>
        </div>
      )}
    </div>
  );
};

export default Profile;