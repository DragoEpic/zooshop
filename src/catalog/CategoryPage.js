import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import Item from '../components/Item';
import ShowFullItem from '../components/ShowFullItem';
import categorySubcategoryNames from './CategoryNames';
import './style/CategoryPage.css';

const CategoryPage = ({ addToOrder }) => {
    const { category, subcategory } = useParams();
    const [items, setItems] = useState([]);
    const [selectedItem, setSelectedItem] = useState(null);

    useEffect(() => {
        const fetchItems = async () => {
            try {
                const res = await axios.get(`http://localhost:5000/api/products/${category}/${subcategory}`);
                setItems(res.data);
            } catch (err) {
                console.error('Помилка при завантаженні товарів:', err);
            }
        };

        fetchItems();
    }, [category, subcategory]);

    return (
        <div className="category-page">

            <h2 className="subcategory-title">
                {categorySubcategoryNames[category]?.[subcategory] || 'Підкатегорія'}
            </h2>

            <div className="products-grid">
                {items.map(item => (
                    <div className="item-wrapper" key={item.id}>
                        <Item
                            item={item}
                            onAdd={() => {
                                addToOrder(item);
                                console.log("Додано до кошика:", item);
                            }}
                            onShowItem={() => setSelectedItem(item)}
                        />
                    </div>
                ))}
            </div>

            {selectedItem && (
                <ShowFullItem
                    item={selectedItem}
                    onShowItem={() => setSelectedItem(null)}
                    onAdd={(item) => {
                        addToOrder(item);
                        console.log("Додано:", item);
                    }}
                />
            )}
        </div>
    );
};

export default CategoryPage;
