const express = require('express');
const product_router = express.Router();
const { Handle_Add_product_db, Handle_get_product_db,  upload} = require('../../controllers/product_controller')
product_router.post('/Add_to_db',upload.array("images", 5),Handle_Add_product_db)
product_router.get('/Get_to_db',Handle_get_product_db)

module.exports = product_router;