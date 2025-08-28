import React, { useState, useRef } from "react";
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { Navigation, Pagination } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/swiper-bundle.css';
import Header from './components/Header';
import Footer from './components/Footer';
import Items from "./components/Items";
import ShowFullItem from "./components/ShowFullItem";
import DeliveryTerms from './components/DeliveryTerms';
import PaymentTerms from "./components/PaymentTerms";
import Checkout from "./components/Checkout";
import Contacts from "./components/Contacts";
import AboutUs from "./components/AboutUs";
import newItems from "./components/newItems";
import ScrollToTop from './components/ScrollToTop';
import Dogs from "./catalog/Dogs";
import CategoryPage from './catalog/CategoryPage';
import Cats from "./catalog/Cats";
import Rodents from "./catalog/Rodents";
import Fishes from "./catalog/Fishes";
import Birds from "./catalog/Birds";
import ProductPage from "./components/ProductPage";
import Reptiles from "./catalog/Reptiles";

const App = () => {
    const [orders, setOrders] = useState([]);
    const [items] = useState(newItems);
    const [showFullItem, setShowFullItem] = useState(false);
    const [fullItem, setFullItem] = useState({});
    const itemsSectionRef = useRef();

    const scrollToItems = () => {
        if (itemsSectionRef.current) {
            itemsSectionRef.current.scrollIntoView({ behavior: 'smooth' });
        }
    };

    const addToOrder = (item) => {
        const isInArray = orders.some(el => el.id === item.id);
        if (!isInArray) {
            setOrders([...orders, item]);
        }
    };

    const deleteOrder = (id) => {
        setOrders(orders.filter(el => el.id !== id));
    };

    const updateQuantity = (id, increment) => {
        setOrders(prev =>
            prev.map(item =>
                item.id === id
                    ? { ...item, quantity: Math.max(1, item.quantity + increment) }
                    : item
            )
        );
    };

    const onShowItem = (item) => {
        setFullItem(item);
        setShowFullItem(!showFullItem);
    };

    return (
        <Router>
            <div className="wrapper">
                <Header orders={orders} onDelete={deleteOrder} scrollToItems={scrollToItems} />
                <ScrollToTop />
                <Routes>
                    <Route
                        path="/"
                        element={
                            <MainPage
                                items={items}
                                showFullItem={showFullItem}
                                fullItem={fullItem}
                                onShowItem={onShowItem}
                                addToOrder={addToOrder}
                                itemsSectionRef={itemsSectionRef}
                            />
                        }
                    />
                    <Route path="/about-us" element={<AboutUs />} />
                    <Route path="/delivery-terms" element={<DeliveryTerms />} />
                    <Route path="/payment-terms" element={<PaymentTerms />} />
                    <Route path="/contacts" element={<Contacts />} />
                    <Route path="/checkout" element={
                        <Checkout
                            orders={orders}
                            onUpdateQuantity={updateQuantity}
                        />
                    } />
                    <Route path="/catalog/dogs" element={<Dogs />} />
                    <Route path="/catalog/cats" element={<Cats />} />
                    <Route path="/catalog/rodents" element={<Rodents />} />
                    <Route path="/catalog/fishes" element={<Fishes />} />
                    <Route path="/catalog/birds" element={<Birds />} />
                    <Route path="/catalog/reptiles" element={<Reptiles />} />
                    <Route path="/catalog/:category/:subcategory" element={<CategoryPage addToOrder={addToOrder} />} />
                    <Route
                        path="/product/:category/:subcategory/:id"
                        element={<ProductPage addToOrder={addToOrder} />}
                    />

                </Routes>
                <Footer />
            </div>
        </Router>
    );
};

const MainPage = ({ items, showFullItem, fullItem, onShowItem, addToOrder, itemsSectionRef }) => {
    const location = useLocation();
    const isHomePage = location.pathname === '/';

    const handleArrowVisibility = (swiper) => {
        const prev = document.querySelector('.swiper-button-prev');
        const next = document.querySelector('.swiper-button-next');

        if (!prev || !next) return;

        prev.style.display = swiper.isBeginning ? 'none' : 'block';
        next.style.display = swiper.isEnd ? 'none' : 'block';
    };


    return (
        <>
            {isHomePage && (
                <div className="category-swiper-wrapper">
                    <div className="swiper-button-prev custom-prev"></div>
                    <div className="category-swiper">
                        <Swiper
                            modules={[Navigation, Pagination]}
                            slidesPerView={5}
                            spaceBetween={20}
                            freeMode={true}
                            pagination={{ clickable: true }}
                            navigation={{
                                nextEl: '.swiper-button-next',
                                prevEl: '.swiper-button-prev'
                            }}
                            onSwiper={handleArrowVisibility}
                            onSlideChange={handleArrowVisibility}
                        >
                            <SwiperSlide className="category-slide">
                                <Link to="/catalog/dogs" className="category-link">
                                    <img src="/img/categories/dogs.webp" alt="Собаки" />
                                    <span>Собаки</span>
                                </Link>
                            </SwiperSlide>

                            <SwiperSlide className="category-slide">
                                <Link to="/catalog/cats" className="category-link">
                                    <img src="/img/categories/cats.webp" alt="Кішки" />
                                    <span>Кішки</span>
                                </Link>
                            </SwiperSlide>

                            <SwiperSlide className="category-slide">
                                <Link to="/catalog/rodents" className="category-link">
                                    <div className="category-image-wrapper">
                                        <img src="/img/categories/rodents.webp" alt="Гризуни" />
                                    </div>
                                    <span>Гризуни</span>
                                </Link>
                            </SwiperSlide>

                            <SwiperSlide className="category-slide">
                                <Link to="/catalog/fishes" className="category-link">
                                    <img src="/img/categories/fishes.webp" alt="Риби" />
                                    <span>Риби</span>
                                </Link>
                            </SwiperSlide>

                            <SwiperSlide className="category-slide">
                                <Link to="/catalog/birds" className="category-link">
                                    <img src="/img/categories/birds.webp" alt="Птахи" />
                                    <span>Птахи</span>
                                </Link>
                            </SwiperSlide>

                            <SwiperSlide className="category-slide">
                                <Link to="/catalog/reptiles" className="category-link">
                                    <img src="/img/categories/reptiles.webp" alt="Рептилії" />
                                    <span>Рептилії</span>
                                </Link>
                            </SwiperSlide>
                        </Swiper>
                    </div>
                    <div className="swiper-button-next custom-next"></div>
                </div>
            )}
            <div ref={itemsSectionRef} id="items-section">
                <Items onShowItem={onShowItem} items={items} onAdd={addToOrder} />
            </div>
            {showFullItem && (
                <ShowFullItem onAdd={addToOrder} onShowItem={onShowItem} item={fullItem} />
            )}
        </>
    );
};

export default App;
