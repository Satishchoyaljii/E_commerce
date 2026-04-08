const express = require('express');
const multer = require("multer");
const storage = multer.memoryStorage();
const upload = multer({ storage });

const cart_model = require("../models/Cart");
async function Handle_Add_product_db_cart(req, res) {
    try {
        const { body } = req;
        const { _id, 'brand and model': brand_model, product_pricing, images } = body;
        let productQuantity = 1;
        const parsedPricing = JSON.parse(product_pricing);
        const parsedBrand = JSON.parse(brand_model);
        const parsedImages = JSON.parse(images);
        const cartproducts = await cart_model({
            product_id: _id,
            brand_model: parsedBrand,
            product_pricing: parsedPricing,
            quantity: productQuantity,
            images: parsedImages
        })

        const save_cartproducts = await cartproducts.save();

        return res.status(201).json({
            success: true,
            cart_message: "✅ Product added to cart successfully",
            cart_products: save_cartproducts,
        });

    } catch (err) {
        console.error("❌ Error saving product to cart:", err.message);
        return res.status(500).json({ success: false, message: "Server error" });
    }
}

async function Handle_get_product_db_cart(req, res) {

    try {
        const products_id = await cart_model.find();
        // console.log(products_id)

        if (!products_id || products_id.length === 0) {
            return res.status(404).json({
                success: false,
                cart_message: "No products in DB cart"
            });
        }

        return res.json({
            success: true,
            cart_message: `Products fetched successfully from cart`,
            cart_products: products_id
        });

    } catch (err) {
        console.error("❌ Error fetching products: from cart", err.message);
        return res.status(500).json({ success: false, message: "Server error" });
    }

}

async function Handle_delete_product_db_cart(req, res) {
    try {
        const { id } = req.body;
        // console.log("pro id", id)
        if (!id) {
            return res.status(400).json({ message: "Product ID is required" });
        }
        const deletedProduct = await cart_model.findByIdAndDelete(id);
        if (!deletedProduct) {
            return res.status(404).json({ message: "Product not found in cart" });
        }
        res.status(200).json({
            message: "Product removed successfully from database",
            id,
        });

    } catch (error) {
        console.error("Error deleting cart product:", error);
        res.status(500).json({ message: "Server error while deleting product" });
    }

}
async function Handle_update_db(req, res) {
    try {
        const updates = req.body
        // console.log(updates);
        for (const item of updates) {
            await cart_model.findByIdAndUpdate(
                item._id,
                { quantity: item.quantity },
                { new: true }
            );
        }
        return res.json({ success: true, message: "Cart updated successfully" });
    } catch (error) {
        console.error("Error updating the cart product:", error);
        res.status(500).json({ message: "Server error while updating product" });
    }
}

module.exports = { Handle_Add_product_db_cart, Handle_get_product_db_cart, Handle_delete_product_db_cart, Handle_update_db, upload }