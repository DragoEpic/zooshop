import React from 'react';
import { Link } from 'react-router-dom';
import BackToHomeButton from "../components/BackToHomeButton";

const Fishes = () => {
    const subcategories = [
        { name: 'Корм для риб', path: 'food' },
        { name: 'Ліки для риб', path: 'medicines' },
        { name: 'Акваріуми і тумби для рибок', path: 'aquariums_stands' },
        { name: 'Обладнання для акваріумів', path: 'equipment' },
        { name: 'Декорації для акваріуму', path: 'decorations' },
        { name: 'Догляд за водою', path: 'water_care' },
        { name: 'Ставки та фонтани', path: 'ponds_fountains' },
        { name: 'Аксесуари для акваріумістики', path: 'accessories' },
        { name: 'Акваріумна хімія', path: 'chemicals' },
        { name: 'Дизайн акваріума', path: 'design' },
        { name: 'Контроль параметрів води в акваріумі', path: 'water_testing' }
    ];

    return (
        <>
            <div className="back-button-wrapper">
                <BackToHomeButton />
            </div>
            <div className="subcategory-list">
                <h2>Риби</h2>
                <ul>
                    {subcategories.map((sub) => (
                        <li key={sub.path}>
                            <Link to={`/catalog/fishes/${sub.path}`}>{sub.name}</Link>
                        </li>
                    ))}
                </ul>
            </div>

            <div className='container'>
                <div className='catalog-text'>
                    <h2>Акваріумний світ ZooShop — краса, гармонія та турбота про рибок</h2>
                    <p>Рибки — це не просто домашні улюбленці, а частина справжнього підводного всесвіту.
                        У ZooShop ми допомагаємо створити для них комфортне, здорове і естетично привабливе середовище.
                        Наша місія — забезпечити кожну рибку, креветку чи равлика всім необхідним для щасливого життя.</p>

                    <p>У нашому каталозі ви знайдете не лише корми та лікувальні засоби, а й сучасне акваріумне обладнання, декорації, тумби,
                        тести для води, хімію та засоби для догляду. Ми працюємо тільки з перевіреними брендами, які гарантують безпеку та якість.</p>

                    <div className="section-title">Що ми пропонуємо для акваріумістики?</div>
                    <div className="section-content">
                        <ul>
                            <li><strong>Корм для риб</strong> — щоденний, спеціалізований, для різних видів і розмірів риб.</li>
                            <li><strong>Ліки та профілактика</strong> — засоби для лікування води, протипаразитарні та вітамінні препарати.</li>
                            <li><strong>Акваріуми та тумби</strong> — класичні та дизайнерські рішення для будь-якого інтер’єру.</li>
                            <li><strong>Обладнання</strong> — фільтри, компресори, нагрівачі, освітлення та інше.</li>
                            <li><strong>Декорації</strong> — натуральні та штучні прикраси, укриття, фони, гравій.</li>
                            <li><strong>Хімія та догляд</strong> — кондиціонери, стабілізатори pH, бактерії для запуску біобалансу.</li>
                            <li><strong>Контроль параметрів</strong> — тести для води, електронні та стрічкові аналізатори.</li>
                            <li><strong>Ставки, фонтани, аксесуари</strong> — зовнішнє оформлення, насоси, УФ-лампи, сачки тощо.</li>
                        </ul>
                    </div>

                    <div className="section-title">Чому ZooShop — ідеальний вибір для акваріумістів?</div>
                    <div className="section-content">
                        Ми знаємо, наскільки важлива стабільність у водному середовищі.
                        Наші консультанти допоможуть підібрати все: від фільтра до останнього камінчика.
                        Ми працюємо як для новачків, так і для професійних акваріумістів.
                    </div>

                    <div className="section-title">Зручно, вигідно і з турботою</div>
                    <div className="section-content">
                        Замовити все для вашого акваріума — просто.
                        Декілька кліків на сайті — і ваше замовлення вже готується до відправки.
                        Доставляємо по Києву та всій Україні швидко й акуратно.
                    </div>

                    <div className="section-title">ZooShop — гармонія природи у вашому домі</div>
                    <div className="section-content">
                        Підводний світ — це заспокоєння, натхнення і краса.
                        Створіть акваріум, який радує вас щодня, а ми подбаємо про якість і надійність кожної деталі.
                    </div>
                </div>
            </div>
        </>
    );
};

export default Fishes;
