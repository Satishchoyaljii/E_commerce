import React, { useState, useContext } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { seller_register } from '../../Features/authentication/Seller_auth';
const Seller_signUP = () => {
    const [showError, setShowError] = useState(true)
    const dispatch = useDispatch();
    const { loading, sign_up_error } = useSelector(
        (state) => state.seller_auth
    );

    // console.log(sign_up_error)

    const {
        register,
        handleSubmit,
        watch,
        reset,
        formState: { errors },
    } = useForm();

    const password = watch("password");

    const onSubmit = async (data) => {
        // const newData = { ...data }
        // newData.role = "seller"
        // console.log(newData);
        dispatch(seller_register(data));
        reset();
    }


    return (
        <div className='main_signUP_div relative '>
            {/* error div */}
            <div className={`Error_show_section border-2 border-red-600 h-80 w-64 fixed top-30 left-[42%]  transform transition-transform duration-400 flex flex-col items-center ${sign_up_error && sign_up_error.length > 0 && showError ? " translate-y-0" : "-translate-y-[500px]"} bg-blue-300`}>

                <div className="p-4 border-b flex justify-between w-64">
                    <h2 className="text-xl font-bold text-red-600">Errors</h2>
                    <button className="text-xl font-bold cursor-pointer"
                        onClick={() => setShowError(false)}
                    >X</button>

                </div>

                <ul className="p-4 space-y-4">
                    {sign_up_error && sign_up_error.length > 0 && sign_up_error.map((err, index) => (
                        <li key={index} className="text-red-600 font-semibold bg-red-100 p-2 rounded-md">
                            {err}
                        </li>
                    ))}
                </ul>
            </div>

            <div className="flex justify-center items-center min-h-screen bg-gray-100">

                <form
                    onSubmit={handleSubmit(onSubmit)}
                    className="bg-white p-8 rounded-2xl shadow-lg w-96"
                    autoComplete="on"
                >
                    <h2 className="text-2xl font-bold mb-6 text-center">Vendore's Registration</h2>

                    {/* vendor Name */}
                    <div className="mb-4">
                        <label className="block text-gray-700">Vendor name</label>
                        <input
                            type="text"
                            {...register("name", { required: " Name is required" })}
                            className="w-full p-2 border rounded-lg mt-1"
                            placeholder="Enter your vendor name"
                            autoComplete="name"
                        />
                        {errors.name && (
                            <p className="text-red-500 text-sm">{errors.name.message}</p>
                        )}
                    </div>


                    {/* Email */}
                    <div className="mb-4">
                        <label className="block text-gray-700">Email</label>
                        <input
                            type="email"
                            {...register("email", {
                                required: "Email is required",
                                pattern: {
                                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                                    message: "Enter a valid email",
                                },
                            })}
                            className="w-full p-2 border rounded-lg mt-1"
                            placeholder="Enter your email"
                            autoComplete="email"
                        />
                        {errors.email && (
                            <p className="text-red-500 text-sm">{errors.email.message}</p>
                        )}
                    </div>

                    {/* Mobile */}
                    <div className="mb-4">
                        <label className="block text-gray-700">Mobile.No</label>
                        <input
                            type="text"
                            {...register("mobile", {
                                required: "Mobile number is required",
                                pattern: {
                                    value: /^[0-9]{10}$/,
                                    message: "Enter a valid 10-digit mobile number",
                                },
                            })}
                            className="w-full p-2 border rounded-lg mt-1"
                            placeholder="Enter your Mobile No"
                            autoComplete="tel"
                        />
                        {errors.mobile && (
                            <p className="text-red-500 text-sm">{errors.mobile.message}</p>
                        )}
                    </div>


                    <div className="mb-4">
                        <label className="block text-gray-700">Password</label>
                        <input
                            type="password"
                            {...register("password", {
                                required: "Password is required",
                                pattern: {
                                    value:
                                        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
                                    message:
                                        "Password must be at least 8 characters, include uppercase, lowercase, number, and special character",
                                },
                            })}
                            className="w-full p-2 border rounded-lg mt-1"
                            placeholder="Enter your password"
                            autoComplete="new-password"
                        />
                        {errors.password && (
                            <p className="text-red-500 text-sm">{errors.password.message}</p>
                        )}
                    </div>

                    {/* Confirm Password */}
                    <div className="mb-4">
                        <label className="block text-gray-700">Confirm password</label>
                        <input
                            type="password"
                            {...register("confirm_pass", {
                                required: "Confirm password is required",
                                validate: (value) =>
                                    value === password || "Passwords do not match",
                            })}
                            className="w-full p-2 border rounded-lg mt-1"
                            placeholder="Confirm password"
                            autoComplete="new-password"
                        />
                        {errors.confirm_pass && (
                            <p className="text-red-500 text-sm">
                                {errors.confirm_pass.message}
                            </p>
                        )}
                    </div>

                    {/* Submit */}
                    <button
                        type="submit"
                        className="w-full bg-blue-500 text-white p-2 rounded-lg hover:bg-blue-600"
                    >
                        Sign up
                    </button>

                    <p className="text-sm text-gray-600 mt-4 text-center">
                        Already have an vendor account?{" "}
                        <NavLink to="/Seller_authntication" className="text-blue-500 hover:underline">
                            Login
                        </NavLink>
                    </p>
                </form>

            </div>

        </div>
    )
}

export default Seller_signUP
