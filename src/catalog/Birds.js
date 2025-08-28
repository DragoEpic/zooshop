import React from 'react';
import { Link } from 'react-router-dom';
import BackToHomeButton from "../components/BackToHomeButton";

const Birds = () => {
    const subcategories = [
        { name: 'Корм для птахів', path: 'food' },
        { name: 'Вітаміни для птахів', path: 'vitamins' },
        { name: 'Клітки і будиночки для птахів', path: 'cages_houses' },
        { name: 'Підставки для кліток', path: 'stands' },
        { name: 'Засоби гігієни', path: 'hygiene' },
        { name: 'Аксесуари', path: 'accessories' },
        { name: 'Для диких птахів', path: 'wild_birds' }
    ];

    return (
        <>
            <div className="back-button-wrapper">
                <BackToHomeButton />
            </div>
            <div className="subcategory-list">
                <h2>Птахи</h2>
                <ul>
                    {subcategories.map((sub) => (
                        <li key={sub.path}>
                            <Link to={`/catalog/birds/${sub.path}`}>{sub.name}</Link>
                        </li>
                    ))}
                </ul>
            </div>

            <div className='container'>
                <div className='catalog-text'>
                    <h2>Усе для птахів — догляд, комфорт і щасливе щебетання</h2>
                    <p>У ZooShop ми розуміємо, що птахи — це не просто декоративні тварини, а справжні друзі та джерело радості в домі. Ми зібрали для вас найкращі товари, щоб забезпечити їм комфорт, здоров’я та активне життя. В асортименті є все — від кормів і вольєрів до іграшок і засобів для догляду.</p>

                    <p>Наші товари підходять для різних видів птахів — папуг, канарок, амадин, корел, хвилястих, неразлучників та багатьох інших. Ми ретельно відбираємо продукцію, щоб вона була безпечною, якісною та приносила задоволення і вашому улюбленцю, і вам.</p>

                    <div className="section-title">Що ви знайдете для птахів у ZooShop?</div>
                    <div className="section-content">
                        <ul>
                            <li><strong>Корм та ласощі</strong> — поживні суміші для щоденного раціону та смачні доповнення до меню.</li>
                            <li><strong>Вітаміни та добавки</strong> — для підтримки імунітету та здорового вигляду оперення.</li>
                            <li><strong>Клітки та вольєри</strong> — зручні, просторі й безпечні для життя улюбленця.</li>
                            <li><strong>Іграшки</strong> — дзвіночки, драбинки, качелі для активності та розваг.</li>
                            <li><strong>Гігієна</strong> — ванночки, засоби для чищення, гігієнічні аксесуари.</li>
                            <li><strong>Аксесуари</strong> — годівниці, поїлки, гнізда, жердочки та інше для зручності.</li>
                            <li><strong>Переноски</strong> — зручне транспортування до ветеринара або у подорожі.</li>
                        </ul>
                    </div>

                    <div className="section-title">Чому ZooShop — ідеальний вибір для птахів?</div>
                    <div className="section-content">
                        У нас працюють фахівці, які розуміються на потребах птахів. Ми обираємо лише сертифіковану продукцію від надійних брендів. Ваша пташка заслуговує найкращого, і ми це гарантуємо.
                    </div>

                    <div className="section-title">Замовляйте зручно</div>
                    <div className="section-content">
                        Обирайте товари онлайн, додавайте в кошик і замовляйте з доставкою по Києву та всій Україні. Швидко, вигідно і з турботою.
                    </div>

                    <div className="section-title">ZooShop — нехай ваші птахи щебечуть від щастя!</div>
                    <div className="section-content">
                        Ми допомагаємо створити комфортне середовище для кожного птаха. Долучайтеся до нашої спільноти птахолюбів — разом зробимо життя наших пернатих друзів ще яскравішим!
                    </div>
                </div>
            </div>
        </>
    );
};

export default Birds;
