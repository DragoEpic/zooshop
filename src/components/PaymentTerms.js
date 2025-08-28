import React from 'react';
import BackToHomeButton from './BackToHomeButton';
import './style/PaymentTerms.css';

const PaymentTerms = () => {
    return (
        <div className="payment-terms-container">
            <BackToHomeButton className="back-to-home-button" />
            <div className="payment-terms">
                <h1 className="payment-terms-title">Умови оплати</h1>
                <div className="payment-terms-content">
                    <p>
                        У нашому інтернет-магазині ви можете розрахуватися за замовлення різними методами.
                        Доступний розрахунок готівкою чи банківською карткою безпосередньо кур'єру, коли він доставляє вам товар.
                        Альтернативний варіант - сплатити при отриманні у відділенні по Україні через післяплату, використовуючи послуги кур'єрської служби або транспортної компанії.
                    </p>
                    <p>
                        Крім того, можна здійснити передоплату, використовуючи реквізити карток Приват24 або Монобанк.
                        Після того, як ваш заказ буде підтверджено менеджером, ви отримаєте реквізити для здійснення переказу.
                    </p>
                    <p>
                        Просимо врахувати: для одного замовлення обирається лише один спосіб оплати. Часткові платежі, на жаль, не передбачені.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default PaymentTerms;