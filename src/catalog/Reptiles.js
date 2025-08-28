import React from 'react';
import { Link } from 'react-router-dom';
import BackToHomeButton from "../components/BackToHomeButton";

const Reptiles = () => {
    const subcategories = [
        { name: 'Корм для рептилій', path: 'food' },
        { name: 'Вітаміни та Добавки', path: 'supplements' },
        { name: 'Тераріум', path: 'terrarium' },
        { name: 'Обладнання для тераріуму', path: 'equipment' },
        { name: 'Субстрати для тераріуму', path: 'substrates' },
        { name: 'Декорації для тераріуму', path: 'decor' },
    ];

    return (
        <>
            <div className="back-button-wrapper">
                <BackToHomeButton />
            </div>
            <div className="subcategory-list">
                <h2>Рептилії</h2>
                <ul>
                    {subcategories.map((sub) => (
                        <li key={sub.path}>
                            <Link to={`/catalog/reptiles/${sub.path}`}>{sub.name}</Link>
                        </li>
                    ))}
                </ul>
            </div>

            <div className='container'>
                <div className='catalog-text'>
                    <h2>Світ рептилій — унікальний і захопливий. ZooShop — для справжніх знавців</h2>
                    <p>У ZooShop ми знаємо, що догляд за рептиліями вимагає особливих знань і якісного обладнання. Саме тому ми зібрали все необхідне, щоб ваші улюбленці мали комфортне середовище, здоров’я та активність.</p>

                    <p>Від живого корму до професійних тераріумів — усе, що потрібно для черепах, ящірок, хамелеонів, змій та інших рептилій, ви знайдете саме тут. Ми обираємо лише перевірену продукцію, яка відповідає біологічним потребам ваших екзотичних друзів.</p>

                    <div className="section-title">Що ви знайдете у ZooShop для рептилій?</div>
                    <div className="section-content">
                        <ul>
                            <li><strong>Якісне харчування</strong> — спеціалізовані корми, живі та сухі комахи, збалансовані дієти.</li>
                            <li><strong>Підтримка здоров’я</strong> — вітаміни, мінерали, добавки для шкіри, панцира та загального імунітету.</li>
                            <li><strong>Тераріуми та облаштування</strong> — простір, який імітує природне середовище проживання.</li>
                            <li><strong>Обладнання</strong> — лампи, обігрівачі, ультрафіолетові джерела, термометри, зволожувачі.</li>
                            <li><strong>Субстрати та ґрунти</strong> — для зручності, гігієни та збереження природного інстинкту риття.</li>
                            <li><strong>Декорації</strong> — укриття, корчі, рослини, скелі для створення ідеального ландшафту.</li>
                        </ul>
                    </div>

                    <div className="section-title">Чому варто обирати ZooShop для рептилій?</div>
                    <div className="section-content">
                        Ми дбаємо не лише про асортимент, а й про якість кожного товару. ZooShop — це поєднання зручного вибору, експертного підходу та швидкої доставки. У нас купують як новачки, так і досвідчені терраріумісти.
                    </div>

                    <div className="section-title">ZooShop — простий і надійний вибір для екзотичних улюбленців</div>
                    <div className="section-content">
                        Створіть ідеальні умови для життя рептилій разом із ZooShop. Ваші улюбленці — наша турбота.
                    </div>
                </div>
            </div>
        </>
    );
};

export default Reptiles;