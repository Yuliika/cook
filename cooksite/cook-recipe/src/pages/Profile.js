import React, { useState, useEffect } from 'react';
import { auth } from '../firebase';
import { 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword, 
  onAuthStateChanged, 
  signOut 
} from "firebase/auth";

const Profile = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [user, setUser] = useState(null);

  
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      if (currentUser) {
        console.log("Користувач увійшов:", currentUser.email);
        console.log("ID користувача:", currentUser.uid);
      } else {
        console.log("Користувач не авторизований");
      }
    });
    return () => unsubscribe();
  }, []);

  const handleSignUp = async () => {
    try {
      await createUserWithEmailAndPassword(auth, email, password);
      alert("Реєстрація успішна!");
    } catch (error) {
      alert("Помилка: " + error.message);
    }
  };

  const handleLogin = async () => {
    try {
      await signInWithEmailAndPassword(auth, email, password);
      alert("Ви увійшли!");
    } catch (error) {
      alert("Помилка: " + error.message);
    }
  };

  return (
    <div style={{ padding: '50px', textAlign: 'center' }}>
      {user ? (
        <div>
          <h2>Привіт, {user.email}!</h2>
          <button onClick={() => signOut(auth)} className="action-btn btn-dark-brown">Вийти</button>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', maxWidth: '300px', margin: '0 auto' }}>
          <h2>Вхід / Реєстрація</h2>
          <input type="email" placeholder="Email" onChange={(e) => setEmail(e.target.value)} className="profile-input" />
          <input type="password" placeholder="Паро ?ль" onChange={(e) => setPassword(e.target.value)} className="profile-input" />
          <button onClick={handleLogin} className="action-btn btn-dark-brown">Увійти</button>
          <button onClick={handleSignUp} className="action-btn btn-light-beige">Створити акаунт</button>
        </div>
      )}
    </div>
  );
};

export default Profile;