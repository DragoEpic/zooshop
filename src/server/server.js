const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

const dogsData = require('./data/dogs');
const catsData = require('./data/cats');
const rodentsData = require('./data/rodents');
const fishesData = require('./data/fishes');
const birdsData = require('./data/birds');
const reptilesData = require('./data/reptiles');

const categories = {
    dogs: dogsData,
    cats: catsData,
    rodents: rodentsData,
    fishes: fishesData,
    birds: birdsData,
    reptiles: reptilesData
};

app.get('/api/search', (req, res) => {
    const query = req.query.q?.toLowerCase() || '';
    let results = [];

    for (const category in categories) {
        for (const subcategory in categories[category]) {
            const items = categories[category][subcategory];
            const filtered = items.filter(item =>
                item.title.toLowerCase().includes(query)
            ).map(item => ({
                ...item,
                category,
                subcategory
            }));
            results.push(...filtered);
        }
    }

    res.json(results);
});

app.get('/api/categories', (req, res) => {
    res.json(Object.keys(categories));
});

app.get('/api/categories/:category', (req, res) => {
    const { category } = req.params;
    if (!categories[category]) {
        return res.status(404).json({ error: "Категорія не знайдена" });
    }
    res.json(Object.keys(categories[category]));
});

app.get('/api/products/:category/:subcategory', (req, res) => {
    const { category, subcategory } = req.params;
    if (!categories[category] || !categories[category][subcategory]) {
        return res.status(404).json({ error: "Товари не знайдені" });
    }
    res.json(categories[category][subcategory]);
});

const PORT = 5000;
app.listen(PORT, () => {
    console.log(`Server started at http://localhost:${PORT}`);
});
