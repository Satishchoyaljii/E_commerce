const express = require('express');
const seller_auth_router = express.Router();
const { Handle_seller_signUp, Handle_seller_Login,check_seller_Login,Handle_seller_Logout } = require('../../controllers/seller_controller')
seller_auth_router.post('/Sign_up', Handle_seller_signUp);
seller_auth_router.post('/login', Handle_seller_Login);
seller_auth_router.get('/check',check_seller_Login);
seller_auth_router.get('/logout',Handle_seller_Logout);
module.exports = seller_auth_router;