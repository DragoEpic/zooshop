import React, { useState, useRef, useEffect } from 'react';
import { BsBasket2Fill } from "react-icons/bs";
import Order from "./Order";
import { Link, useLocation } from 'react-router-dom';
import BurgerMenu from './BurgerMenu';
import SearchBar from "./SearchBar";

const showOrders = (props) => {
    let summa = 0;
    props.orders.forEach(el => summa += Number.parseFloat(el.price));
    return (
        <div className="items-container">
            {props.orders.map(el => (
                <Order onDelete={props.onDelete} key={el.id} item={el} />
            ))}
            <p className='summa'>Всього до сплати {new Intl.NumberFormat().format(summa)}₴</p>
            <Link to="/checkout" className="checkout-button">
                Оформлення замовлення
            </Link>
        </div>
    );
}

const showNothing = () => {
    return (
        <div className='empty'>
            <h2>Ваш кошик порожній</h2>
        </div>
    );
}

export default function Header(props) {
    const [cartOpen, setCartOpen] = useState(false);
    const cartRef = useRef(null);
    const location = useLocation();
    const isHomePage = location.pathname === '/';

    useEffect(() => {
        const handleClickOutside = (e) => {
            if (cartRef.current && !cartRef.current.contains(e.target)) {
                setCartOpen(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    return (
        <header>
            <div className="header-top">
                <div className="header-left">
                    <a href="/" className="logo">ZooShop</a>
                    <SearchBar />
                </div>

                <div className="header-right">
                    <ul className="nav">
                        <li><Link to="/about-us">Про нас</Link></li>
                        <li><Link to="/delivery-terms">Умови доставки</Link></li>
                        <li><Link to="/payment-terms">Умови оплати</Link></li>
                        <li><Link to="/contacts">Контакти</Link></li>
                    </ul>
                    <BsBasket2Fill
                        onClick={() => setCartOpen(prev => !prev)}
                        className={`shopping-cart-button ${cartOpen ? 'active' : ''}`}
                    />
                    <BurgerMenu />
                </div>

                {cartOpen && (
                    <div className='shop-cart' ref={cartRef}>
                        {props.orders.length > 0 ? showOrders(props) : showNothing()}
                    </div>
                )}
            </div>
            {isHomePage && (
                <div className="header-text">
                    <div className="animal-icon">🐾 🐕 🐈</div>
                    <h1>Ласкаво просимо до нашого магазину</h1>
                    <p>Ми пропонуємо найкращі товари для ваших улюбленців.</p>
                </div>
            )}
        </header>

    );
}