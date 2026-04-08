import { configureStore } from '@reduxjs/toolkit'
import themeReducer from '../Features/theme/themeSlice'
import Seller_authentication from '../Features/authentication/Seller_auth'
import products_data from '../Features/products/Products_data'
import cart from '../Features/Cart/Cart_slice'
export const store = configureStore({
    reducer: {
        theme:themeReducer,
        seller_auth:Seller_authentication,
        products_data:products_data,
        cart:cart
    },
})

