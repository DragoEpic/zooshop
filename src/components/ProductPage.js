import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import ShowFullItem from '../components/ShowFullItem';

const ProductPage = ({ addToOrder }) => {
    const { category, subcategory, id } = useParams();
    const [item, setItem] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchItem = async () => {
            try {
                const res = await axios.get(`http://localhost:5000/api/products/${category}/${subcategory}`);
                const found = res.data.find(product => product.id.toString() === id);
                if (found) {
                    setItem(found);
                } else {
                    console.warn("Товар не знайдений");
                }
            } catch (error) {
                console.error('Помилка завантаження товару:', error);
            }
        };

        fetchItem();
    }, [category, subcategory, id]);

    if (!item) return <h2>Товар не знайдений</h2>;

    return (
        <ShowFullItem
            item={item}
            onAdd={() => addToOrder(item)}
            onShowItem={() => navigate(-1)}
        />
    );
};

export default ProductPage;
