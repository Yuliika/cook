import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Breakfast from './pages/Breakfast'; // Імпортуємо сторінку сніданків
import Lunch from './pages/Lunch';
import Desserts from './pages/Desserts';
import Cold from './pages/Cold';
import Drinks from './pages/Drinks';
import Profile from './pages/Profile';
import './App.css';


function App() {
  return (
    <Router>
      <div className="App">
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/breakfast" element={<Breakfast />} />
          <Route path="/lunch" element={<Lunch />} />
          <Route path="/desserts" element={<Desserts />} />
          <Route path="/cold" element={<Cold />} />
          <Route path="/drinks" element={<Drinks />} />
          <Route path="/profile" element={<Profile />} />
          {/* Тут можна додати маршрути для обідів та десертів згодом */}
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}

export default App;