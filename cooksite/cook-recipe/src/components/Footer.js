import React from 'react';

const Footer = () => {
  return (
    <footer id="registration" style={{ padding: '40px 20px', textAlign: 'center', backgroundColor: '#8B5A2B', color: '#F5DEB3' }}>
        <h3 style={{ marginBottom: '10px' }}>Станьте частиною нашої спільноти!</h3>
        <p style={{ marginBottom: '25px' }}>Зареєструйтеся, щоб зберігати власні рецепти та залишати відгуки.</p>
        
        <button className="action-btn btn-light-beige">
            Зареєструватися зараз
        </button>
        
        <hr style={{ border: '0', borderTop: '1px solid rgba(245, 222, 179, 0.3)', margin: '30px 0' }} />
        <p>Контакти: info@recipe-book.com | Тел: +380 99 123 11 00</p>
    </footer>
  );
};

export default Footer;