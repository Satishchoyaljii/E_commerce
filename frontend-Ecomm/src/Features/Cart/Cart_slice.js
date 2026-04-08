import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

//  Add cart product to db thunk
export const Add_cart_products = createAsyncThunk("cart_data_Add", async (Add_products_data, { rejectWithValue }) => {
    try {

        const res = await axios.post("http://localhost:5500/cart/cart_Add_to_db", Add_products_data, { withCredentials: true });
        return res.data; //! backend response
    }

    catch (error) {
        console.log("Backend error:", error.response.data);
        return rejectWithValue(error.response?.data || { product_error: ["failed to add cart product to DB "] });
    }
})

// ! get the all products from DB 
export const Get_cart_products_data = createAsyncThunk(
    "cart_data_Add",
    async (_, { rejectWithValue }) => {
        try {
            const res = await axios.get(
                "http://localhost:5500/cart/cart_data_Get",
                { withCredentials: true }
            );
            return res.data; //! backend response
        } catch (error) {
            console.log("Backend error:", error.response?.data);
            return rejectWithValue(
                error.response?.data || {
                    product_error: ["failed to GET products From DB "],
                }
            );
        }
    }
);

export const removeCartProduct = createAsyncThunk(
    "cart/removeCartProduct",
    async (id, { rejectWithValue }) => {
        try {
            await axios.delete("http://localhost:5500/cart/delete_cart_product_db", {
                data: { id },
            });
            return id;
        } catch (err) {
            return rejectWithValue(err.response?.data || "Failed to remove item");
        }
    }
);

// UPDATE cart product in DB
export const Update_cart_product = createAsyncThunk(
    "cart/updateCartProduct",
    async (updateData, { rejectWithValue }) => {
        try {
            // console.log("updateData",updateData)
            const res = await axios.put(
                "http://localhost:5500/cart/update_cart_product",
                 updateData,
                { withCredentials: true }
            );

            return res.data;  // backend response
        } catch (error) {
            console.log("Backend error:", error.response?.data);
            return rejectWithValue(
                error.response?.data || { update_error: ["Failed to UPDATE cart product"] }
            );
        }
    }
);

const cart_slice = createSlice({
    name: "cart",
    initialState: {
        productId: null,
        cart_products: [],  // all products id lis
        cart_error: null,
        cart_message: null,
    },

    reducers: {
        setProductId: (state, action) => {
            state.productId = action.payload;
        },
    },

    extraReducers: (builder) => {

        builder
            .addCase(Get_cart_products_data.pending, (state) => {

                state.cart_error = null;
                state.cart_message = null;
            })
            .addCase(Get_cart_products_data.fulfilled, (state, action) => {

                state.cart_products = action.payload.cart_products; // use only products array

                state.cart_message = action.payload.message;
            })

            .addCase(Get_cart_products_data.rejected, (state, action) => {

                state.cart_error = action.payload?.product_error || ["Failed to fetch products from cart"];
            });

        builder
            .addCase(removeCartProduct.fulfilled, (state, action) => {

                state.cart_message = action.payload.message; // use only products array
            })

            .addCase(removeCartProduct.rejected, (state, action) => {

                state.cart_error = action.payload?.message || ["Failed to fetch products from cart its delete cart products"];
            });

        builder
            .addCase(Update_cart_product.pending, (state) => {
                state.cart_error = null;
                state.cart_message = null;
            })

            .addCase(Update_cart_product.fulfilled, (state, action) => {
                state.cart_message = action.payload.message;

                // OPTIONAL: Update state.cart_products locally (helps UI update instantly)
                const updatedProduct = action.payload.updated_product;

                if (updatedProduct) {
                    state.cart_products = state.cart_products.map((item) =>
                        item._id === updatedProduct._id ? updatedProduct : item
                    );
                }
            })

            .addCase(Update_cart_product.rejected, (state, action) => {
                state.cart_error =
                    action.payload?.update_error || ["Failed to update cart product"];
            });


    }


})

export const { setProductId } = cart_slice.actions;
export default cart_slice.reducer;