const mongoose = require("mongoose");
const { Schema } = mongoose;

// Variation schema
const VariationSchema = new Schema(
  {
    attributes: { type: Map, of: String },
    price: { type: String },
    stock: { type: Number },
    variationsSku: { type: String, unique: true }
  },
  { _id: false }
);

const PricingSchema = new Schema({
  mrp: { type: String, required: true },
  selling_price: { type: String, required: true }
});

const model_brandSchema = new Schema({
  brand: { type: String, required: true },
  model: { type: String, required: true }
});

const ProductSchema = new Schema(
  {
    baseSku: { type: String, unique: true },
    main: { type: String, required: true },
    sub: { type: String, required: true },
    subSub: { type: String },
    brand_model:{type:[model_brandSchema]},
    product_pricing:{type:[PricingSchema]},
    variations: { type: [VariationSchema], default: [] },

    fields: { type: Object, default: {} },

    images: [
      {
        filename: String,
        contentType: String,
        data: Buffer
      }
    ]
  },
  { timestamps: true }
);

// remove accidental "id" index if mongoose ever tries to create it
ProductSchema.index({ id: 1 }, { unique: false, sparse: true });

module.exports = mongoose.model("Product", ProductSchema);
