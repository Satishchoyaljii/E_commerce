import React, { useState, useContext } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { seller_login } from '../../Features/authentication/Seller_auth';

const Seller_login = () => {

    const { register, handleSubmit, formState: { errors } } = useForm();
    const dispatch = useDispatch();
    const { playLoad } = useSelector(
        (state) => state.seller_auth
    );
    // console.log("message role -> ",Message.role)
    const navigate = useNavigate();

    // console.log("seller login data from db -> ", islogin);

    const onSubmit = async (data) => {
        dispatch(seller_login(data));
        // alert(playLoad.message)
        if (playLoad.role === "admin") {
            navigate('/Admin_Deshboard');
        } else {
            navigate('/Become_seller/Seller_Deshboard');
        }

    }

    return (
        <div className='flex justify-center items-center min-h-screen bg-gray-100'>

            <form onSubmit={handleSubmit(onSubmit)}
                className="bg-white p-8 rounded-2xl shadow-lg w-96"
            >

                <h2 className="text-2xl font-bold mb-6 text-center">Vendor Login</h2>

                <div className="mb-4">
                    <label className="block text-gray-700">Email</label>
                    <input
                        type="email"
                        placeholder="Email"
                        {...register("email", {
                            required: "Email is required",
                            pattern: { value: /^\S+@\S+$/i, message: "Invalid email" }
                        })}
                        className="w-full p-2 border rounded-lg mt-1"
                    />
                    {errors.email && <p className="text-sm text-red-500">{errors.email.message}</p>}
                </div>

                <div className="mb-4">
                    <label className="block text-gray-700">Password</label>
                    <input
                        type="password"
                        placeholder="Password"
                        {...register("password", {
                            required: "Password is required",
                            minLength: { value: 6, message: "Minimum 6 characters" }
                        })}
                        className="w-full p-2 border rounded-lg mt-1"
                    />
                    {errors.password && <p className="text-sm text-red-500">{errors.password.message}</p>}

                </div>
                {/* Submit Button */}
                <button
                    type="submit"
                    className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition"
                >
                    Signup
                </button>
                <p className="text-sm text-gray-600 mt-4 text-center">
                    Become a vendor register here...{" "}
                    <NavLink to="/Become_seller/vendor_singUp" className="text-blue-500 hover:underline">
                        Sign Up
                    </NavLink>
                </p>

            </form>
        </div>
    )
}

export default Seller_login
