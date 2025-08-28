import React from 'react';
import BackToHomeButton from './BackToHomeButton';
import './style/DeliveryTerms.css';

const DeliveryTerms = () => {
    return (
        <div className="delivery-terms-container">
            <BackToHomeButton />
            <div className="delivery-terms">
                <h1 className="delivery-terms-title">Умови доставки</h1>
                <div className="delivery-terms-content">
                    <p>
                        Наш інтернет-магазин ZooShop прагне забезпечити вам найзручніший та ефективний сервіс доставки. Ми здійснюємо доставку з понеділка по п’ятницю в період з 09:00 до 18:00.
                    </p>
                    <h2>Доставка по Україні:</h2>
                    <p>
                        Ми здійснюємо доставку зоотоварів по всій Україні через провідні кур'єрські служби.
                    </p>
                    <ul>
                        <li><strong>Мінімальна сума для доставки наложеним платежем:</strong> 200 грн. Для замовлень менше цієї суми необхідна 100% передоплата.</li>
                        <li><strong>Необхідні дані для кур'єрської служби:</strong> при оформленні замовлення, будь ласка, вкажіть ваше повне ім’я, місто доставки, адресу відділення та контактний номер телефону для швидшої обробки.</li>
                    </ul>
                    <p>
                        <strong>Будь ласка, зверніть увагу:</strong> Ми не несемо відповідальності за цілісність товару під час його транспортування. Рекомендуємо перевіряти стан упаковки та товару при отриманні на відділенні.
                    </p>
                    <p>
                        <strong>Вартість доставки визначається відповідно до тарифів кожного з перевізників.</strong> Ми працюємо з наступними компаніями:
                    </p>
                    <ul>
                        <li><strong>Нова Пошта:</strong> <a href="https://novaposhta.ua" target="_blank" rel="noopener noreferrer">novaposhta.ua</a></li>
                        <li><strong>Justin:</strong> <a href="https://justin.ua" target="_blank" rel="noopener noreferrer">justin.ua</a></li>
                        <li><strong>Укрпошта:</strong> <a href="https://ukrposhta.ua" target="_blank" rel="noopener noreferrer">ukrposhta.ua</a></li>
                    </ul>
                    <p>
                        Завжди намагаємося забезпечити найкращий сервіс для наших клієнтів і сподіваємося, що ваша покупка буде приємною та комфортною. Якщо у вас виникли питання або потреби в уточненні, не соромтеся звертатися до нашої служби підтримки.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default DeliveryTerms;