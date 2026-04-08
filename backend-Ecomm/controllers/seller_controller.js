const bcrypt = require("bcrypt");

const seller_model = require('../models/Seller_model')

const jwt = require("jsonwebtoken");

const JWT_SECRET = "supersecretkey"; 

// these is for savig seller data into Db and check existing seller
async function Handle_seller_signUp(req, res) {
    try {
        const seller_data = req.body;
        // console.log(seller_data);

        const existingUser = await seller_model.findOne({
            $or: [{ email: seller_data.email }, { mobile: seller_data.mobile }]
        });

        // console.log('existingUser',existingUser)

        if (existingUser) {

            let ErrorMsg = [];
            if (existingUser.email === seller_data.email) {

                ErrorMsg.push("Email already registered");
            }

            if (existingUser.mobile === seller_data.mobile) {

                ErrorMsg.push("Mobile number already registered");
            }

            return res.status(400).json({
                success: false,
                signup_error: ErrorMsg,
            });
        }
         //encrypt pass here...
        seller_data.password = await bcrypt.hash(seller_data.password, 10);

        const New_seller = new seller_model(seller_data);
        await New_seller.save();
        // console.log(New_seller)
        res.status(200).json({
            success: true,
            message: "Seller registered successfully",
            seller: { id: New_seller._id, email: New_seller.email, mobile: New_seller.mobile }
        })

    }
    catch (err) {
        console.log(err)
        if (err.code === 11000) {
            const field = Object.keys(err.keyValue)[0];
            console.log(field);
            return res.status(400).json({
                success: false,
                message: `${field} alreaady exists :${err.keyValue[field]}`
            })
        }
        res.status(500).json({ success: false, message: "Server error" });
    }
}

async function Handle_seller_Login(req, res) {
    try {
        const { email, password } = req.body;

        const seller = await seller_model.findOne({ email });

        if (!seller) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        const check_pass = await bcrypt.compare(password, seller.password);
        if (!check_pass) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password"
            });
        }

        //  Hardcoded admin credentials
        const ADMIN_EMAIL = "admin1@gmail.com";
        const ADMIN_PASSWORD = "Admin@123"; 

        let role = "seller";
        if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
            role = "admin";
        }

        const token = jwt.sign(
            { id: seller._id, email: seller.email, role },
            JWT_SECRET,
            { expiresIn: "1d" }
        );

        res.cookie("Seller_token", token, {
            httpOnly: true,
            secure: false, // true if HTTPS
            sameSite: "lax",
            maxAge: 24 * 60 * 60 * 1000
        });

        return res.json({
            success: true,
            role,
            message: `${role} login successful`,
            user: { id: seller._id, email: seller.email }
        });

    } catch (error) {
        console.error("from seller login ", error);
        res.status(500).json({ success: false, message: "Server error" });
    }
}


async function check_seller_Login(req, res) {
    const token = req.cookies.Seller_token;
    if (!token) {
        return res.status(401).json({
            success: false, message: "Not logged in"
        })
    }
    try {

        const decode = jwt.verify(token, JWT_SECRET);
        const seller = await seller_model.findById(decode.id).select("-password");

        if (!seller) {
            return res.status(404).json({ success: false, message: "Seller not found" });
        }
        res.json({ success: true, seller });
    }
    catch (error) {
        res.status(403).json({ success: false, message: "Invalid/expired token seller login time out " });
    }
}

async function Handle_seller_Logout(req, res) {
    res.clearCookie("Seller_token"); // default cookie name
    res.json({ success: true, message: "Logged out successfully" });
}

module.exports = { Handle_seller_signUp, Handle_seller_Login, check_seller_Login, Handle_seller_Logout }