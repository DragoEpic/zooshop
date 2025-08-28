import React, { useState } from 'react';
import BackToHomeButton from './BackToHomeButton';
import './style/Checkout.css';

const Checkout = ({ orders = [], onUpdateQuantity }) => {
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        phone: '',
        email: '',
        deliveryMethod: '',
        deliveryDetails: '',
        city: '',
        branch: '',
        paymentMethod: '',
    });
    const [error, setError] = useState('');

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prevData) => ({ ...prevData, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const orderData = {
            ...formData,
            items: orders,
        };

        try {
            const response = await fetch('http://localhost:5000/api/orders', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(orderData),
            });

            if (!response.ok) {
                const errorResponse = await response.json();
                setError(errorResponse.message || 'Помилка при відправці замовлення');
                throw new Error(errorResponse.message || 'Помилка при відправці замовлення');
            }

            const result = await response.json();
            console.log('Заказ успішно відправлений:', result);
            setFormData({
                firstName: '',
                lastName: '',
                phone: '',
                email: '',
                deliveryMethod: '',
                deliveryDetails: '',
                city: '',
                branch: '',
                paymentMethod: '',
            });
            setError('');
        } catch (error) {
            console.error('Помилка:', error);
        }
    };

    const handleQuantityChange = (id, increment) => {
        onUpdateQuantity(id, increment);
    };

    const calculateTotal = () => {
        return orders.reduce((total, item) => total + (item.price * item.quantity), 0);
    };

    return (
        <div className='checkout-container'>
            <BackToHomeButton />
            <div className="checkout">
                <h2 className="checkout-title">Оформлення замовлення</h2>
                {error && <p className="error-message">{error}</p>}
                <div className="checkout-items">
                    {orders.length > 0 ? (
                        orders.map(item => (
                            <div className="checkout-item" key={item.id}>
                                <img src={"./img/" + item.img} alt={item.title} className="checkout-item-image"/>
                                <div className="checkout-item-info">
                                    <h3>{item.title}</h3>
                                    <p>{item.price} грн</p>
                                    <div className="checkout-item-quantity">
                                        <button onClick={() => handleQuantityChange(item.id, -1)}>-</button>
                                        <span>{item.quantity}</span>
                                        <button onClick={() => handleQuantityChange(item.id, 1)}>+</button>
                                    </div>
                                </div>
                            </div>
                        ))
                    ) : (
                        <p>Ваш кошик порожній</p>
                    )}
                </div>
                <p className="checkout-total">Всього до сплати: {new Intl.NumberFormat().format(calculateTotal())}₴</p>
                <form className="checkout-form" onSubmit={handleSubmit}>
                    <div className="form-group">
                        <input
                            type="text"
                            name="firstName"
                            placeholder="Ім'я"
                            value={formData.firstName}
                            onChange={handleChange}
                            required
                            className="form-input"
                        />
                    </div>
                    <div className="form-group">
                        <input
                            type="text"
                            name="lastName"
                            placeholder="Прізвище"
                            value={formData.lastName}
                            onChange={handleChange}
                            required
                            className="form-input"
                        />
                    </div>
                    <div className="form-group">
                        <input
                            type="tel"
                            name="phone"
                            placeholder="Телефон"
                            value={formData.phone}
                            onChange={handleChange}
                            required
                            className="form-input"
                        />
                    </div>
                    <div className="form-group">
                        <input
                            type="email"
                            name="email"
                            placeholder="E-mail"
                            value={formData.email}
                            onChange={handleChange}
                            required
                            className="form-input"
                        />
                    </div>
                    <div className="form-group">
                        <select
                            name="deliveryMethod"
                            value={formData.deliveryMethod}
                            onChange={handleChange}
                            required
                            className="form-select"
                        >
                            <option value="">Оберіть спосіб доставки</option>
                            <option value="nova-poshta-office">Нова пошта у відділення</option>
                            <option value="nova-poshta-postomat">Нова Пошта в поштомат</option>
                        </select>
                    </div>
                    {formData.deliveryMethod === 'nova-poshta-office' && (
                        <>
                            <div className="form-group">
                                <input
                                    type="text"
                                    name="city"
                                    placeholder="Ваше місто"
                                    value={formData.city}
                                    onChange={handleChange}
                                    className="form-input"
                                />
                            </div>
                            <div className="form-group">
                                <input
                                    type="text"
                                    name="branch"
                                    placeholder="Відділення"
                                    value={formData.branch}
                                    onChange={handleChange}
                                    className="form-input"
                                />
                            </div>
                        </>
                    )}
                    {formData.deliveryMethod === 'nova-poshta-postomat' && (
                        <div className="form-group">
                            <input
                                type="text"
                                name="deliveryDetails"
                                placeholder="Введіть номер та адресу поштомата"
                                value={formData.deliveryDetails}
                                onChange={handleChange}
                                className="form-input"
                            />
                        </div>
                    )}
                    <div className="form-group">
                        <select
                            name="paymentMethod"
                            value={formData.paymentMethod}
                            onChange={handleChange}
                            required
                            className="form-select"
                        >
                            <option value="">Оберіть спосіб оплати</option>
                            <option value="card">Готівкою або карткою при отриманні</option>
                        </select>
                    </div>
                    <button type="submit" className="submit-button">Підтвердити замовлення</button>
                </form>
            </div>
        </div>
    );
};

export default Checkout;