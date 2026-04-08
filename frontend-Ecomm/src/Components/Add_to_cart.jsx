import React, { useState, useEffect } from "react";
import { FaTrash, FaMinus, FaPlus } from "react-icons/fa";
import { NavLink, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { removeCartProduct, Update_cart_product } from '../Features/Cart/Cart_slice'

const Add_to_cart = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { cart_products } = useSelector((state) => state.cart);

  //  Local state for live quantity updates
  const [localCart, setLocalCart] = useState([]);
  // console.log(localCart)

  // Initialize localCart from Redux
  useEffect(() => {
    setLocalCart(cart_products.map((item) => ({ ...item })));
  }, [cart_products]);

  // Handle quantity change
  const handleQuantityChange = (productId, currentQty, action) => {
    const updatedCart = localCart.map((item) => {
      let {
        _id,
        product_id,
        quantity,
        images: { filename, contentType, data },
        brand_model: [{ brand, model }],
        product_pricing: [{ mrp, selling_price }]
      } = item;

      const price = Number(selling_price?.replace(/,/g, ""))
      if (item._id === productId) {
        let newQty = item.quantity;
        if (action === "increase") newQty = currentQty + 1;
        else if (action === "decrease" && currentQty > 1) newQty = currentQty - 1;
        return { ...item, quantity: newQty, newprice: newQty * price };
      }
      return item;
    });
    setLocalCart(updatedCart);
  };

  //  Remove item
  const handleRemoveItem = (productId) => {
    const updatedCart = localCart.filter((item) => item._id !== productId);
    dispatch(removeCartProduct(productId))
    setLocalCart(updatedCart);
  };

  //  Calculate totals
  const subtotal = localCart.reduce(
    (acc, pro) =>
      acc +
      Number(
        pro.product_pricing?.[0]?.selling_price?.replace(/,/g, "") *
        (pro.quantity || 1)
      ),
    0
  );

  //here i send the data which i want to update 
  useEffect(() => {
    // console.log(localCart)
    const minimalUpdates = localCart.map(item => ({
    _id: item._id,
    quantity: item.quantity,
    updated_price:item.newprice
  }));
    dispatch(Update_cart_product(minimalUpdates));
  }, [localCart]);


  return (
    <div className="main_cart mt-8 flex flex-col lg:flex-row justify-between gap-8 bg-gray-100 min-h-screen px-10 py-8">
      {/* Right Side - Cart Items */}
      <div className="right_side flex-1 bg-white shadow-lg rounded-2xl p-6">
        <div className="headings border-b pb-3 mb-6">
          <h1 className="font-semibold text-3xl text-gray-800">Your Cart</h1>
          <p className="text-gray-500 mt-1">
            {localCart.length} item(s) in your cart
          </p>
        </div>

        {localCart.length === 0 ? (
          <div className="text-center py-12 text-gray-500 text-lg">
            🛒 Your cart is empty
          </div>
        ) : (
          <div className="flex flex-col gap-6">
            {localCart.map((pro, index) => {
              const { brand_model, product_pricing, images, quantity, _id } = pro;
              //  Convert image Buffer to base64
              let imageSrc = "https://via.placeholder.com/150";
              if (images?.data?.data) {
                const base64String = btoa(
                  new Uint8Array(images.data.data).reduce(
                    (acc, byte) => acc + String.fromCharCode(byte),
                    ""
                  )
                );
                imageSrc = `data:${images.contentType};base64,${base64String}`;
              }

              const price =
                Number(product_pricing?.[0]?.selling_price?.replace(/,/g, "")) *
                (quantity || 1);

              return (
                <div
                  key={index}
                  className="product flex items-center justify-between bg-gray-50 rounded-xl shadow-md hover:shadow-xl transition duration-300 p-4"
                >
                  {/* Left - Image + Details */}
                  <div className="flex items-center gap-4">
                    <img
                      src={imageSrc}
                      alt="product"
                      className="w-24 h-24 object-contain rounded-lg border"
                    />
                    <div>
                      <h2 className="text-lg font-semibold text-gray-800">
                        {`${brand_model?.[0]?.brand || ""} ${brand_model?.[0]?.model || ""
                          }`}
                      </h2>

                      {/*  Quantity Increase/Decrease Buttons */}
                      <div className="flex items-center gap-3 mt-3">
                        <button
                          onClick={() =>
                            handleQuantityChange(_id, quantity, "decrease")
                          }
                          className="bg-gray-200 hover:bg-gray-300 text-gray-800 px-3 py-1 rounded-full text-sm font-bold transition"
                        >
                          <FaMinus />
                        </button>
                        <span className="text-lg font-semibold text-gray-700 w-6 text-center">
                          {quantity}
                        </span>
                        <button
                          onClick={() =>
                            handleQuantityChange(_id, quantity, "increase")
                          }
                          className="bg-gray-200 hover:bg-gray-300 text-gray-800 px-3 py-1 rounded-full text-sm font-bold transition"
                        >
                          <FaPlus />
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Right - Price + Remove */}
                  <div className="text-right">
                    <div className="price mb-3">
                      <p className="text-xl font-semibold text-green-600">
                        ₹{price.toLocaleString()}
                      </p>
                      <p className="text-sm line-through text-gray-400">
                        ₹{product_pricing?.[0]?.mrp || "0"}
                      </p>
                    </div>
                    <button
                      className="flex items-center gap-1 text-red-500 font-medium hover:text-red-700 transition"
                      onClick={() => handleRemoveItem(_id)}
                    >
                      <FaTrash /> Remove
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Left Side - Summary */}
      <div className="left_side w-full lg:w-[30rem] bg-white rounded-2xl shadow-lg p-6 h-fit">
        <h2 className="text-2xl font-semibold text-gray-800 mb-4 border-b pb-2">
          Order Summary
        </h2>

        <div className="flex justify-between text-gray-700 text-lg mb-2">
          <p>Subtotal</p>
          <p>₹{subtotal.toLocaleString()}</p>
        </div>

        <div className="flex justify-between text-gray-500 text-sm mb-4">
          <p>Shipping</p>
          <p>Free</p>
        </div>

        <div className="border-t pt-3 flex justify-between text-xl font-semibold text-gray-800">
          <p>Total</p>
          <p>₹{subtotal.toLocaleString()}</p>
        </div>

        <button
          onClick={() => navigate("/checkout")}
          className="w-full mt-6 bg-blue-600 text-white font-medium text-lg py-3 rounded-xl hover:bg-blue-700 transition"
        >
          Proceed to Checkout
        </button>

        <NavLink
          to="/"
          className="block text-center mt-3 text-blue-600 hover:underline"
        >
          ← Continue Shopping
        </NavLink>
      </div>
    </div>
  );
};

export default Add_to_cart;
