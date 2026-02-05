const express = require('express');
const axios = require('axios');
const app = express();
const port = 3000;

// Set view engine
app.set('view engine', 'ejs');

// Route chính
app.get('/', async (req, res) => {
  try {
    const response = await axios.get('https://api.escuelajs.co/api/v1/products?limit=50');
    const products = response.data;
    res.render('index', { products });
  } catch (error) {
    console.error(error);
    res.status(500).send('Error fetching products');
  }
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});