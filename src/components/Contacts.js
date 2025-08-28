import React from 'react';
import BackToHomeButton from './BackToHomeButton';
import './style/Contacts.css';

const Contacts = () => {
    return (
        <div className="contacts-container">
            <BackToHomeButton />
            <div className="contacts-info">
                <h1 className="contacts-title">Контакти</h1>
                <div className="contacts-details">
                    <h3>Графік роботи:</h3>
                    <p>
                        Консультації і оформлення замовлень здійснюється в телефонному режимі:
                    </p>
                    <ul>
                        <li><strong>Пн.–Пт.:</strong> з 9:00 до 18:00</li>
                        <li><strong>Сб, Нед.:</strong> вихідний</li>
                    </ul>
                    <h3>Телефони:</h3>
                    <p>
                        050-123-45-67
                    </p>
                    <p>
                        050-123-45-67
                    </p>
                    <h3>Email:</h3>
                        <p>
                            info@zooshop
                        </p>
                </div>
            </div>
        </div>
    );
};

export default Contacts;