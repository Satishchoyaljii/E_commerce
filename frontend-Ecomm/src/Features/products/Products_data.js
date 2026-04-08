import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

//  Add product thunk
export const Add_products_data = createAsyncThunk("products_data_add", async (products_data, { rejectWithValue }) => {

    try {
        const res = await axios.post("http://localhost:5500/products/Add_to_db", products_data, { withCredentials: true });
        return res.data; //! backend response
    }
    
    catch (error) {
        console.log("Backend error:", error.response.data);
        return rejectWithValue(error.response?.data || { product_error: ["failed to add products to DB "] });
    }
})

// ! get the all products from DB 
export const Get_products_data = createAsyncThunk(
    "products_data_get",
    async (_, { rejectWithValue }) => {
        try {
            const res = await axios.get(
                "http://localhost:5500/products/Get_to_db",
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


const Products_info = createSlice({
    name: "products_data",
    initialState: {
        products: [],     // all products list
        product: null,    // single product (after adding)
        loading: false,
        error: null,
        message: null,
    },
    reducers: {},
    extraReducers: (builder) => {
        // 🔹 Add Product Cases
        builder
            .addCase(Add_products_data.pending, (state) => {
                state.loading = true;
                state.error = null;
                state.message = null;
            })
            .addCase(Add_products_data.fulfilled, (state, action) => {
                state.loading = false;
                state.product = action.payload;  // backend returns new product
                state.message = "Product added successfully!";
            })
            .addCase(Add_products_data.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload?.product_error || ["Failed to add product"];
            });

        // 🔹 Get Products Cases

        builder
            .addCase(Get_products_data.pending, (state) => {
                state.loading = true;
                state.error = null;
                state.message = null;
            })
            .addCase(Get_products_data.fulfilled, (state, action) => {
                state.loading = false;
                state.products = action.payload.products; // use only products array
                state.message = action.payload.message;
            })

            .addCase(Get_products_data.rejected, (state, action) => {
                state.loading = false;
                state.error =
                    action.payload?.product_error || ["Failed to fetch products"];
            });

    },

});

export default Products_info.reducer;