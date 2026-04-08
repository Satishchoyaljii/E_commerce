const product_model = require('../models/Products');
const multer = require("multer");
const storage = multer.memoryStorage();
const upload = multer({ storage });

async function Handle_Add_product_db(req, res) {
    try {
        const { body, files } = req;
        // console.log(body)
        const {
            main,
            sub,
            subSub,
            ...restFields
        } = body;

        // console.log(" Body fields:", body);
        // console.log(" Image files:", files);

        const parsedFields = {};
        Object.keys(restFields).forEach(key => {
            try {
                parsedFields[key] = JSON.parse(restFields[key]);
            } catch {
                parsedFields[key] = restFields[key];
            }
        });

        const {
            'Brand and model': brand_model,
            'product pricing': product_pricing,
        } = parsedFields;

        // console.log("parsedFields",parsedFields)
        //! genrate sku id for products

        const brand_Model = brand_model[0];

        //? base sku id 
        const base_sku_id = `${main?.slice(0, 3).toUpperCase()}-${sub?.slice(0, 3).toUpperCase()}-${subSub?.replace(/\s+/g, "").slice(0, 3).toUpperCase()}-${brand_Model?.brand?.slice(0, 3).toUpperCase()}-${brand_Model?.model?.replace(/\s+/g, "").slice(0, 3).toUpperCase()}`

        //  Parse variations safely
        let variations = [];

        if (body.variations) {
            try {
                let parsedVariationArray = Array.isArray(body.variations)
                    ? body.variations
                    : JSON.parse(body.variations); 
                variations = parsedVariationArray.flatMap(item => {
                    try {
                        const { price, stock, ...attrs } = item;
                        // console.log("attrs", attrs)
                        const values = Object.values(attrs);
                        const [first, second] = values;
                        const variations_sku_id = `${base_sku_id}-${(first || '').slice(0, 3).toUpperCase()}-${(second || '').replace(/\s+/g, "").slice(0, 3).toUpperCase()}`;
                        return {
                            attributes: attrs,
                            price: price ? String(price) : "",
                            stock: stock ? Number(stock) : 0,
                            variationsSku: variations_sku_id,
                        };
                    }
                    catch {
                        console.log("error from variations product controller")
                        return [];
                    }
                });
            }
            catch (err) {
                console.error("❌ Variation parsing failed:", err.message);
            }
        }

        //  Prepare image objects
        const images = (files || []).map((file) => ({
            filename: file.originalname,
            contentType: file.mimetype,
            data: file.buffer, // storing in DB directly
        }));

        // Create product object
        const newProduct = new product_model({
            baseSku: base_sku_id,
            main,
            sub,
            subSub,
            brand_model,
            product_pricing,
            fields: parsedFields, // dynamic extra fields
            variations,
            images,

        });

        // console.log("newProduct",newProduct);

        // Save into MongoDB
        const savedProduct = await newProduct.save();

        return res.status(201).json({
            success: true,
            message: "✅ Product added successfully",
            product: savedProduct,
        });

    } catch (err) {
        console.error("❌ Error saving product:", err.message);
        return res.status(500).json({ success: false, message: "Server error" });
    }
}

async function Handle_get_product_db(req, res) {
    try {
        const products = await product_model.find();
        if (!products || products.length === 0) {
            return res.status(404).json({
                success: false,
                message: "No products in DB"
            });
        }

        return res.json({
            success: true,
            message: `Products fetched successfully`,
            products: products
        });
    } catch (err) {
        console.error("❌ Error fetching products:", err.message);
        return res.status(500).json({ success: false, message: "Server error" });
    }
}


module.exports = { Handle_Add_product_db, Handle_get_product_db, upload }
