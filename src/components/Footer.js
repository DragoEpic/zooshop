import React from "react";
import { BsFacebook, BsTwitter, BsInstagram } from 'react-icons/bs';
import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="footer-container">
                <div className="footer-section logo-section">
                    <p className="footer-description">
                        Магазин товарів для ваших улюбленців. У нас ви знайдете все, що потрібно вашому вихованцю.
                    </p>
                </div>
                <div className="footer-section navigation-section">
                    <h3>Навігація</h3>
                    <ul className="footer-links">
                        <li><Link to="/about-us">Про нас</Link></li>
                        <li><Link to="/contacts">Контакти</Link></li>
                        <li><Link to="/delivery-terms">Доставка</Link></li>
                        <li><Link to="/payment-terms">Оплата</Link></li>
                    </ul>
                </div>
                <div className="footer-section contact-section">
                    <h3>Контакти</h3>
                    <p>Адреса: </p>
                    <p>Email: info@zooshop</p>
                    <p>Телефон: +38 (050) 123-45-67</p>
                </div>

                <div className="footer-section social-section">
                    <h3>Ми у соцмережах</h3>
                    <div className="social-icons">
                        <a href="https://facebook.com" className="social-icon" target="_blank" rel="noopener noreferrer">
                            <BsFacebook />
                        </a>
                        <a href="https://instagram.com" className="social-icon" target="_blank" rel="noopener noreferrer">
                            <BsInstagram />
                        </a>
                        <a href="https://twitter.com" className="social-icon" target="_blank" rel="noopener noreferrer">
                            <BsTwitter />
                        </a>
                    </div>
                </div>

                <div className="footer-section newsletter-section">
                    <h3>Підписка на розсилку</h3>
                    <form className="newsletter-form">
                        <input type="email" placeholder="Введіть ваш email" required />
                        <button type="submit">Підписатися</button>
                    </form>
                </div>
            </div>

            <div className="footer-bottom">
                <p>&copy; 2025 Всі права захищені | zooshop</p>
            </div>
        </footer>
    );
}

export default Footer;