import React from 'react';
import './App.css';
import Breakfast from './pages/Breakfast'; // Імпортуємо твою сторінку

function App() {
  return (
    <div className="App">
      {/* Тут пізніше буде твій Navbar (меню) */}
      
      <main>
        <Breakfast /> {/* Викликаємо сторінку сніданків */}
      </main>

      {/* Тут пізніше буде твій Footer */}
    </div>
  );
}

export default App;