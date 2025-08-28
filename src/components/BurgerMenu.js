import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './style/BurgerMenu.css';

const BurgerMenu = () => {
    const [isOpen, setIsOpen] = useState(false);

    const toggleMenu = () => {
        setIsOpen(!isOpen);
    };

    return (
        <>
            <button className={`burger-icon ${isOpen ? 'open' : ''}`} onClick={toggleMenu}>
                <span className="burger-line"></span>
                <span className="burger-line"></span>
                <span className="burger-line"></span>
            </button>

            {isOpen && <div className="overlay" onClick={toggleMenu}></div>}

            <nav className={`menu ${isOpen ? 'menu-open' : ''}`}>
                <ul>
                    <li><Link to="/about-us">Про нас</Link></li>
                    <li><Link to="/delivery-terms">Умови доставки</Link></li>
                    <li><Link to="/payment-terms">Умови оплати</Link></li>
                    <li><Link to="/contacts">Контакти</Link></li>
                </ul>
            </nav>
        </>
    );
};

export default BurgerMenu;