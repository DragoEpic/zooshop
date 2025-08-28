import React, { Component } from "react";
import Item from "./Item";
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/swiper-bundle.css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { Navigation, Pagination, } from 'swiper/modules';


export class Items extends Component {
    render() {
        return (
            <div className='container-title-1'>
                <h2 className='section-title-2'>Новинки</h2>
                <Swiper
                    modules={[Navigation, Pagination,]}
                    slidesPerView={5}
                    spaceBetween={20}
                    pagination={{clickable: true}}
                    loop={false}
                >
                    {this.props.items.map(el => (
                        <SwiperSlide key={el.id}>
                            <Item onShowItem={this.props.onShowItem} item={el} onAdd={this.props.onAdd}/>
                        </SwiperSlide>
                    ))}
                </Swiper>
                <div className='container'>
                    <div className='catalog-text'>
                        <h2>Зоотовари для Ваших Улюбленців</h2>
                        <p>Ми знаємо, що благополуччя ваших домашніх улюбленців є для вас пріоритетом. Тому ми створюємо
                            ідеальне середовище для ваших улюбленців, пропонуючи широкий вибір якісних товарів для
                            тварин. Наша мета – зробити життя вашого вихованця яскравішим і комфортнішим, завдяки
                            великому асортименту кормів і аксесуарів. З нами ви зможете забезпечити довге та щасливе
                            життя вашому улюбленцю!</p>
                        <p>У нашому зоомаркеті ZooShop ви знайдете все необхідне для:</p>
                        <ul>
                            <li>Котів</li>
                            <li>Собак</li>
                            <li>Гризунів</li>
                            <li>Рептилій</li>
                            <li>Птахів</li>
                            <li>Риб</li>
                        </ul>
                        <div className="section-title">Товари для собак та корми від лідерів ринку</div>
                        <div className="section-content">Ми пропонуємо великий вибір товарів для собак: корми,
                            аксесуари, комфортні лежанки та переноски. Забезпечте безпеку і зручність вашого улюбленця з
                            нашим асортиментом для подорожей і активних ігор. Ви знайдете все, що потрібно для
                            дресирування та щоденного догляду.
                        </div>
                        <div className="section-title">Аксесуари та корм для котів</div>
                        <div className="section-content">Наш зоомагазин пропонує різноманітні товари для котів будь-яких
                            порід. Відповідний наповнювач для котячого туалету, іграшки, ліжечка та кігтеточки – все це
                            ви знайдете у нас. Також у продажу є миски, перенесення і засоби для догляду за котами.
                        </div>
                        <div className="section-title">Зоотовари для інших тварин</div>
                        <div className="section-content">Ми також маємо все необхідне для птахів, гризунів та рептилій.
                            Виберіть якісні корми та аксесуари для ваших вихованців, включаючи клітки та іграшки. Наш
                            асортимент постійно оновлюється для максимального комфорту ваших улюбленців.
                        </div>
                        <div className="section-title">Акваріуми та аксесуари</div>
                        <div className="section-content">Для акваріумістів ми пропонуємо широкий вибір акваріумів та
                            обладнання. Ви знайдете все: від повноцінних акваріумів до техніки для створення підводного
                            світу, включаючи фільтри, аератори і освітлення. Наш асортимент включає якісний корм для риб
                            від перевірених брендів.
                        </div>
                        <div className="section-title">Купити зоотовари онлайн</div>
                        <div className="section-content">Ви можете придбати все необхідне для вашого вихованця за
                            вигідними цінами на нашому сайті. Безкоштовна доставка по Києву при замовленні від 1000
                            гривень! Ми постійно вдосконалюємо наш сервіс, тому, якщо у вас є питання чи пропозиції,
                            наша служба підтримки завжди готова допомогти.
                        </div>
                    </div>
                </div>
            </div>
        );
    }
}

export default Items;