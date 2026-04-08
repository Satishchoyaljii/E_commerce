import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export const seller_register = createAsyncThunk("seller_auth/seller_register", async (sign_up_data, { rejectWithValue }) => {

    try {
        const res = await axios.post("http://localhost:5500/sellerAuth/Sign_up", sign_up_data, { withCredentials: true });
        return res.data; //! backend response
    }
    catch (error) {
        console.log("Backend error:", error.response.data);
        return rejectWithValue(error.response?.data || { signup_error: ["Signup failed"] });
    }
})

export const seller_login = createAsyncThunk("seller_auth/seller_login", async (sign_up_data, { rejectWithValue }) => {
    try {
        const res = await axios.post("http://localhost:5500/sellerAuth/login", sign_up_data, { withCredentials: true });
        return res.data; //! backend response
    }
    catch (error) {
        console.log("Backend error:", error.response.status);
        return rejectWithValue(error.response?.data?.message || "Signup failed");
    }
})

export const check_seller_login = createAsyncThunk(
    "seller_auth/check_seller_login",
    async (_, { rejectWithValue }) => {
        try {
            const res = await axios.get("http://localhost:5500/sellerAuth/check", {
                withCredentials: true,
            });
            return res.data;

        } catch (error) {
            return rejectWithValue(error.response?.data?.message || "Not logged in");
        }
    }
);


export const Handle_seller_logout = createAsyncThunk(
    "seller_auth/Logout_Seller",
    async (_, { rejectWithValue }) => {
        try {
            const res = await axios.get("http://localhost:5500/sellerAuth/logout", {
                withCredentials: true,
            });
            return res.data;

        } catch (error) {
            return rejectWithValue(error.response?.data?.message || "Not logged in");
        }
    }
);

const Seller_authentication = createSlice(
    {
        name: "seller_auth",
        initialState: {
            seller: null, //! seller info from backend
            loading: false,
            error: null,
            Message: null,
            sucess: null,
            islogin: false,
            sign_up_error:null,
            playLoad:null

        },
        reducers: {},
        extraReducers: (builder) => {
            //! seller register
            builder
                .addCase(seller_register.pending, (state) => {
                    state.loading = true;
                    state.error = null;
                })

                .addCase(seller_register.fulfilled, (state, action) => {
                    state.loading = false;
                    state.Message = action.payload.message;
                    state.seller = action.payload.seller || null;
                })

                .addCase(seller_register.rejected, (state, action) => {
                    state.loading = false;
                    state.sign_up_error = action.payload?.signup_error ||[];
                    state.state = action.payload.success;

                });
            //! seller login
            builder
                .addCase(seller_login.pending, (state) => {
                    state.loading = true;
                    state.error = null;
                })

                .addCase(seller_login.fulfilled, (state, action) => {
                    state.loading = false;
                    state.playLoad = action.payload;
                    state.islogin = action.payload.success
                    state.seller = action.payload.user || null;
                    
                })

                .addCase(seller_login.rejected, (state, action) => {
                    state.loading = false;
                    state.error = action.payload;
                    state.state = action.payload.success;

                });
            //! check seller login for persistance

            builder
                .addCase(check_seller_login.pending, (state) => {
                    state.loading = true;
                    state.error = null;
                })
                .addCase(check_seller_login.fulfilled, (state, action) => {
                    state.loading = false;
                    state.seller = action.payload.seller || null;
                    state.islogin = true;
                })
                .addCase(check_seller_login.rejected, (state, action) => {
                    state.loading = false;
                    state.seller = null;
                    state.islogin = false;
                    state.error = action.payload;
                });

            //! logout

            builder
                .addCase(Handle_seller_logout.pending, (state) => {
                    state.loading = true;
                    state.error = null;
                })
                .addCase(Handle_seller_logout.fulfilled, (state, action) => {
                    state.loading = false;
                    state.seller = action.payload.seller || null;
                    state.islogin = false;
                })
                .addCase(Handle_seller_logout.rejected, (state, action) => {
                    state.loading = false;
                    state.seller = null;
                    state.islogin = false;
                    state.error = action.payload;
                });
        }

    }
)

export default Seller_authentication.reducer;