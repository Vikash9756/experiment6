const express = require('express');
const mongoose = require('mongoose');

const app = express();

// middleware
app.use(express.json());

// connect MongoDB
mongoose.connect('mongodb://127.0.0.1:27017/productDB')
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

// routes
const productRoutes = require('./routes/productRoutes');
app.use('/api/products', productRoutes);

// start server
app.listen(3000, () => {
    console.log("Server running on port 3000");
});