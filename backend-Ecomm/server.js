const express = require('express');
const app = express();
const cors = require('cors');
const cookieParser = require('cookie-parser');
const ConnectDb = require('./connection/DB');
const seller_auth = require('./routes/seller_auth/seller_authentication')
const product_router = require('./routes/product_router/product_router')
const cart_router = require('./routes/cart_routes/Cart')
const PORT = 5500;

ConnectDb();

app.use(cors({
  origin: "http://localhost:5173",
  credentials: true, // allow cookies
}));

app.use(express.json());
app.use(cookieParser());
app.use(express.urlencoded({ extended: true }));

//  the seller router
app.use('/sellerAuth',seller_auth)

//  the products router
app.use('/products',product_router)

app.use('/cart',cart_router)

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
