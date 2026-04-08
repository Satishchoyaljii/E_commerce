const mongoose = require("mongoose");
const { Schema } = mongoose;

const cartSchema = Schema({
    product_id: { type: String, unique: true },
    brand_model: [{
        brand: String,
        model: String
    }],
    product_pricing: [{
        mrp: String,
        selling_price: String
    }],
    quantity: {
        type: Number,
        default: 1
    },
    images: {
        filename: String,
        contentType: String,
        data: Buffer
    },
    quantity: {
        type: Number,
        default: 1
    },

})

module.exports = mongoose.model("cart", cartSchema);
