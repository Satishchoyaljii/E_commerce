const express = require('express');
const cart_router = express.Router();
const { Handle_Add_product_db_cart, Handle_get_product_db_cart, Handle_delete_product_db_cart,Handle_update_db, upload } = require('../../controllers/cart_controller')
cart_router.post('/cart_Add_to_db', upload.array("images", 5), Handle_Add_product_db_cart)
cart_router.get('/cart_data_Get', Handle_get_product_db_cart)
cart_router.delete('/delete_cart_product_db', Handle_delete_product_db_cart)
cart_router.put('/update_cart_product',Handle_update_db)

module.exports = cart_router;