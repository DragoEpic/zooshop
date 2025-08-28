const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const cors = require('cors');
const sanitizeHtml = require('sanitize-html');
const csrf = require('csurf');
const cookieParser = require('cookie-parser');
const helmet = require('helmet');

const app = express();
const port = 5000;

app.use(cors());
app.use(bodyParser.json({ limit: '10kb' }));
app.use(cookieParser());
app.use(csrf({ cookie: true }));
app.use(helmet());

mongoose.connect('mongodb://localhost:27017/myDatabase', {
    useNewUrlParser: true,
    useUnifiedTopology: true,
});

const orderSchema = new mongoose.Schema({
    firstName: String,
    lastName: String,
    phone: String,
    email: String,
    deliveryMethod: String,
    deliveryDetails: String,
    city: String,
    branch: String,
    paymentMethod: String,
    items: [
        {
            id: String,
            title: String,
            price: Number,
            quantity: Number,
            img: String,
        },
    ],
});

const Order = mongoose.model('Order', orderSchema);

app.post('/api/orders', async (req, res) => {
    try {
        const sanitizedData = {
            ...req.body,
            items: req.body.items.map(item => ({
                ...item,
                title: sanitizeHtml(item.title),
            })),
        };

        const order = new Order(sanitizedData);
        await order.save();
        res.status(201).send(order);
    } catch (error) {
        console.error('Error while saving order:', error);
        res.status(400).send({ message: 'Invalid order data', error: error.message });
    }
});

app.get('/form', (req, res) => {
    res.send(`<form action="/api/submit" method="POST">
                <input type="hidden" name="_csrf" value="${req.csrfToken()}">
                <!-- other form fields -->
                <button type="submit">Submit</button>
              </form>`);
});

app.post('/api/submit', (req, res) => {
    const sanitizedContent = sanitizeHtml(req.body.content);
    res.send('Content saved');
});

app.get('/', (req, res) => {
    res.send('Сервер працює!');
});

app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).send('Something broke!');
});

app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`);
});