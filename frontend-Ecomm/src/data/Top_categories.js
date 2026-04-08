const categories = [
    { name: "Mobile", img: "top_categories/mobile.png" },

    {
        name: "Electronics",
        img: "top_categories/Electronics.webp",
        subItems: [
            {
                name: "Audio",
                subcategories: [
                    "Bluetooth Headphones",
                    "Wired Headphones",
                    "True Wireless Earbuds",
                    "Bluetooth Speakers",
                    "Soundbars",
                    "Home Theatres",
                    "TV Streaming Device",
                    "Remote Control",
                    "DTH Set top box",
                    "Headphone Covers"
                ]
            },

            {
                name: "Cameras & Accessories",
                subcategories: [
                    "DSLR",
                    "Mirrorless",
                    "Point & Shoot",
                    "Camera Lenses",
                    "Tripods",
                    "Memory Cards"
                ]
            },

            {
                name: "computer & peripherals",
                subcategories: [
                    "All",
                    "Printers",
                    "Monitores",
                    "Projectores",
                    "Barcode Scanners",
                ]
            },

            {
                name: "Gaming",
                subcategories: [
                    "Gaming Consoles",
                    "Game Controllers",
                    "Gaming Laptops",
                    "VR Headsets"
                ]
            },


            {
                name: "Leptop Accessories",
                subcategories: [
                    "All",
                    "Mouses",
                    "laptop Keyboards",
                    "Routers",
                    "Data cables",
                    "Laptop Adaptor"
                ]
            },

        ]

    },


    { name: "Appliances", img: "top_categories/Appliances.webp" },


    {
        name: "Fashion",
        img: "top_categories/Fashion.webp",
        subItems: [
            {
                name: "Men's Top Wear",
                subcategories: [
                    "All",
                    "Men's T-shirts",
                    "Men's Casual Shirts",
                    "Men's Formal Shirts",
                    "Men's Kurtas",
                    "men's Ethnic Sets"
                ]
            },
            {
                name: "Men's Bottom Wear",
                subcategories: [
                    "All",
                    "Men's Jeans",
                    "Men's Trousers",
                    "Men's Trackpants",
                    "Men's Shorts",
                    "men's Cargos"
                ]
            },
            {
                name: "Women Ethnic",
                subcategories: [
                    "All",
                    "Women Sareea",
                    "Women Kurtas & Kurtis",
                    "Ethic Dresses",
                    "Women Gowns",
                    "Women Palazzos & Shararas"
                ]
            },
            {
                name: "Men's Footwear Wear",
                subcategories: [
                    "All",
                    "Men's Sports shoes",
                    "Men's Casual Shoes",
                    "Men's Sandals & Floaters",
                    "Men's Slippers $ Flip Flops",
                    "men's Formal Shoes"
                ]
            },
        ],
    },

    {
        name: "Home & Furniture",
        img: "top_categories/Furniture.png",
        subItems: [

            {
                name: "Home Frunishings",
                subcategories: [
                    "All",
                    "Bed Linens",
                    "Bedsheets",
                    "Blankets",
                    "Bathh linen"
                    , "Floor coverings",
                    "Cushions & Pillows",
                    "Kitchen Linens Sets"
                ]
            }
            ,
            {
                name: "Fruniture"
            }
            ,
            {
                name: 'Living Room Furniture',
                subcategories: [
                    "Sofas Sets & Sectionals",
                    "TV Units",
                    "Dining Sets",
                    "Sofa Beds",
                    "Recliners",
                    "Living Room Chairs",
                    "Cabinet & Drawers"
                ]
            },

            {
                name: 'Kitchen & Dining',
                subcategories: [
                    "All",
                    "Cookware",
                    "Knives, Choppers & Cuttres",
                    "Gas Stoves & Accessories",
                    "Kitchens Tools",
                    "Tableware & Dinnerware",
                    "Containers & Kitchen Storage"
                ]
            }
            ,
            {
                name: 'Bedroom frunitures',
                subcategories: [
                    "Mattresses",
                    "Beds",
                    "Wardrobes",
                    "Side Tables",
                    "TV Units",
                    "Office Tables",
                    "Bookshelves"
                ]
            }
        ]
    },


    {
        name: "Grocery",
        img: "top_categories/grocery.webp",
    },
];

const categoryFields = {
    electronics: {
        mobiles: {
            smartphone: {
                "Brand and model": [
                    { name: "brand", placeholder: "e.g., Samsung", label: "Brand", type: "text" },

                    { name: "model", placeholder: "e.g., Galaxy s23", label: "Model", type: "text" },
                ],
                "Memory & Storage Features": [
                    { name: "ram", placeholder: "e.g, 8GB", label: "RAM", type: "text" },
                    { name: "internal_storage", placeholder: "e.g, 128GB", label: "Internal Storage", type: "text" },
                ],
                "Os & Processor Features": [
                    { name: "Operating_System", placeholder: "e.g, Android 15", label: "Operating System", type: "text" },
                    { name: "Processor_Brand", placeholder: "e.g, Snapdragon", label: "Processor Brand", type: "text" },
                    { name: "Processor_Type", placeholder: "e.g, Snapdragon 7 Gen 4 Mobile", label: "Processor Type", type: "text" },
                    { name: "Processor_Core", placeholder: "e.g, Octa Core", label: "Processor Core", type: "text" },
                    { name: "Primary_Clock_Speed", placeholder: "e.g, 2.8 GHz", label: "Primary Clock Speed", type: "text" },
                    { name: "Operating_Frequency", placeholder: "e.g, 2G GSM/EDGE: Quad-Band (850 MHz, 900 MHz ...", label: "Operating Frequency", type: "textarea" },
                ],
                "Display Features": [
                    { name: "screen_size", placeholder: "e.g, 16.0 cm (6.3 inch)", label: "Screen Size", type: "text" },
                    { name: "Resolution", placeholder: "e.g, 2424 x 1080 Pixels", label: "Resolution", type: "text" },
                    { name: "Resolution_Type", placeholder: "e.g, ", label: "Resolution Type", type: "text" },
                    { name: "Display_Type", placeholder: "e.g, AMOLED Flexible Screen", label: "Display Type", type: "text" },
                    { name: "Other_Display_Features", placeholder: "e.g, Aspect Ratio: 19.8:9, Screen-to-Body Ratio: 94%...", label: "Other Display Features", type: "textarea" },
                ],
                "Camera Features": [
                    { name: "Primary_Camera", placeholder: "e.g, 50MP + 48MP", label: "Primary Camera", type: "text" },
                    { name: "Primary_Camera_Features", placeholder: "e.g, Super Res Zoom Upto 8X. Add Me, Macro Focus, Night Sight ...", label: "Primary Camera Features", type: "textarea" },
                    { name: "Secondary_Camera", placeholder: "e.g, 10.5MP Front Camera", label: "Secondary Camera", type: "text" },
                    { name: "Secondary_Camera_Features", placeholder: "e.g, Front Camera Setup: 32MP Camera (f/2.2 Aperture, 0.7um Pixel Size ...", label: "Secondary Camera Features", type: "textarea" },
                    { name: "Flash", placeholder: "e.g, Rear: LED Flash", label: "Flash", type: "text" },
                    { name: "HD_Recording", placeholder: "e.g, Yes", label: "HD Recording", type: "text" },
                    { name: "Full_HD_Recording", placeholder: "e.g, Yes", label: "Full HD Recording", type: "text" },
                    { name: "Video_Recording", placeholder: "e.g, Yes", label: "Video Recording", type: "text" },
                    { name: "Dual_Camera_Lens", placeholder: "e.g, Primary Camera", label: "Dual Camera Lens", type: "text" },
                    { name: "Frame_Rate", placeholder: "e.g, 60 fps, 30 fps", label: "Frame Rate", type: "text" },
                    { name: "Image_Editor", placeholder: "e.g, yes", label: "Image Editor", type: "text" },
                ],
                "Connectivity Features": [
                    { name: "Network_Type", placeholder: "e.g, 2G, 3G, 4G, 5G", label: "Network Type", type: "text" },
                    { name: "Supported_Networks", placeholder: "e.g, 4G LTE, 5G, GSM, UMTS", label: "Supported Networks", type: "text" },
                    { name: "Internet_Connectivity", placeholder: "e.g, 5G, 4G, 3G, Wi-Fi", label: "Internet Connectivity", type: "text" },
                    { name: "Pre_installed_Browser", placeholder: "e.g, Google Chrome", label: "Pre-installed Browser", type: "text" },
                    { name: "Micro_USB Port", placeholder: "e.g, Yes", label: "Micro USB Port", type: "text" },
                    { name: "Micro_USB_Version", placeholder: "e.g, USB 2.0 (Type C)", label: "Micro USB Version", type: "text" },
                    { name: "Mini_USB Port", placeholder: "e.g, yes", label: "Mini USB Port", type: "text" },
                    { name: "Bluetooth_Version", placeholder: "e.g, v5.4, Low Energy", label: "Bluetooth Version", type: "text" },
                    { name: "Wi_Fi_Version", placeholder: "e.g, WiFi 6 (802.11 ax), WiFi 5 (802.11 ac), 802.11 a/b/g/n, ...", label: "Wi-Fi Version", type: "textarea" },
                    { name: "GPS_Support", placeholder: "e.g, yes", label: "GPS Support", type: "text" },
                    { name: "Audio_Jack", placeholder: "e.g, Type C", label: "Audio Jack", type: "text" },
                    { name: "USB_Connectivity", placeholder: "e.g, yes", label: "USB Connectivity", type: "text" },
                ],
                "Call Features": [
                    { name: "Video_Call_Support", placeholder: "e.g, yes", label: "Video Call Support", type: "text" },
                    { name: "Speaker_Phone", placeholder: "e.g, yes", label: "Speaker Phone", type: "text" },
                    { name: "Call_Records", placeholder: "e.g, Supported", label: "Call Records", type: "text" },
                ],
                "Dimensions": [
                    { name: "Width", placeholder: "e.g, 76.16 mm", label: "Width", type: "text" },
                    { name: "Height", placeholder: "e.g, 162.27 mm", label: "Height", type: "text" },
                    { name: "Depth", placeholder: "e.g, 7.68 mm", label: "Depth", type: "text" },
                    { name: "Weight", placeholder: "e.g, 189 g", label: "Weight", type: "text" },
                ],
                "Battery & Power Features": [
                    { name: "Battery_Capacity", placeholder: "e.g, 7000 mAh", label: "Battery Capacity", type: "text" },
                    { name: "Battery_Type", placeholder: "e.g, BLPC79 Lithium-ion Polymer Battery", label: "Battery Type", type: "text" }
                ],
                "Warranty": [
                    { name: "Warranty_Summary", placeholder: "e.g, 1 Year Manufacturer Warranty for Device and 6 Months Manufacturer Warranty for Inbox Accessories", label: "Warranty Summary", type: "textarea" },
                    { name: "Domestic_Warranty", placeholder: "e.g, 1 Year", label: "Domestic Warranty", type: "text" }
                ],
                "product Description": [
                    { name: "product Description", placeholder: " Describe your product...", label: "product Description", type: "textarea" }
                ],
                "product pricing": [
                    { name: "mrp", placeholder: " product MRP...", label: "MRP", type: "text" },
                    { name: "selling_price", placeholder: " price for selling ", label: "selling price", type: "text" }
                ],
                "product variations": [
                    { name: "color", placeholder: "e.g, black", label: "color", type: "text" },
                    { name: "price", placeholder: "e.g, ₹5000", label: "price", type: "text" },
                    { name: "stock", placeholder: "e.g, 5", label: "stock", type: "text" },
                ]
            },
            featurephones: {
                "Brand and model": [
                    { name: "brand", placeholder: "e.g., Nokia", label: "Brand", type: "text" },
                    { name: "model", placeholder: "e.g., 3310", label: "Model", type: "text" },
                ],
                "Memory & Storage Features": [
                    { name: "internal_storage", placeholder: "e.g, 16MB", label: "Internal Storage", type: "text" },
                    { name: "expandable_storage", placeholder: "e.g, Up to 32GB", label: "Expandable Storage", type: "text" },
                    { name: "phonebook_capacity", placeholder: "e.g, 2000 contacts", label: "Phonebook Capacity", type: "text" },
                ],
                "Display Features": [
                    { name: "screen_size", placeholder: "e.g, 2.4 inch", label: "Screen Size", type: "text" },
                    { name: "display_type", placeholder: "e.g, TFT Color Display", label: "Display Type", type: "text" },
                    { name: "resolution", placeholder: "e.g, 240 x 320 pixels", label: "Resolution", type: "text" },
                    { name: "colors", placeholder: "e.g, 65K Colors", label: "Colors", type: "text" },
                ],
                "Camera Features": [
                    { name: "primary_camera", placeholder: "e.g, 2MP", label: "Primary Camera", type: "text" },
                    { name: "flash", placeholder: "e.g, LED Flash", label: "Flash", type: "text" },
                    { name: "video_recording", placeholder: "e.g, Yes", label: "Video Recording", type: "text" },
                ],
                "Connectivity Features": [
                    { name: "network_type", placeholder: "e.g, 2G, 3G", label: "Network Type", type: "text" },
                    { name: "bluetooth", placeholder: "e.g, v3.0", label: "Bluetooth", type: "text" },
                    { name: "wifi_support", placeholder: "e.g, No", label: "WiFi Support", type: "text" },
                    { name: "usb_port", placeholder: "e.g, Micro USB", label: "USB Port", type: "text" },
                    { name: "audio_jack", placeholder: "e.g, 3.5mm", label: "Audio Jack", type: "text" },
                ],
                "Call Features": [
                    { name: "speed_dial", placeholder: "e.g, 8 Numbers", label: "Speed Dial", type: "text" },
                    { name: "call_timer", placeholder: "e.g, Yes", label: "Call Timer", type: "text" },
                    { name: "speaker_phone", placeholder: "e.g, Yes", label: "Speaker Phone", type: "text" },
                ],
                "Messaging Features": [
                    { name: "sms", placeholder: "e.g, Yes", label: "SMS", type: "text" },
                    { name: "mms", placeholder: "e.g, Yes", label: "MMS", type: "text" },
                    { name: "email", placeholder: "e.g, Basic Email", label: "Email", type: "text" },
                ],
                "Entertainment Features": [
                    { name: "fm_radio", placeholder: "e.g, Yes", label: "FM Radio", type: "text" },
                    { name: "music_player", placeholder: "e.g, MP3, AAC", label: "Music Player", type: "text" },
                    { name: "games", placeholder: "e.g, Snake, Tetris", label: "Pre-installed Games", type: "text" },
                ],
                "Dimensions": [
                    { name: "width", placeholder: "e.g, 51 mm", label: "Width", type: "text" },
                    { name: "height", placeholder: "e.g, 113 mm", label: "Height", type: "text" },
                    { name: "depth", placeholder: "e.g, 13.5 mm", label: "Depth", type: "text" },
                    { name: "weight", placeholder: "e.g, 79.6 g", label: "Weight", type: "text" },
                ],
                "Battery & Power Features": [
                    { name: "battery_capacity", placeholder: "e.g, 1200 mAh", label: "Battery Capacity", type: "text" },
                    { name: "standby_time", placeholder: "e.g, Up to 31 days", label: "Standby Time", type: "text" },
                    { name: "talk_time", placeholder: "e.g, Up to 22 hours", label: "Talk Time", type: "text" },
                ],
                "Warranty": [
                    { name: "warranty_summary", placeholder: "e.g, 1 Year Manufacturer Warranty", label: "Warranty Summary", type: "textarea" },
                    { name: "domestic_warranty", placeholder: "e.g, 1 Year", label: "Domestic Warranty", type: "text" }
                ],
                "product Description": [
                    { name: "product Description", placeholder: " Describe your product...", label: "product Description", type: "textarea" }
                ],
                "product pricing": [
                    { name: "mrp", placeholder: " product MRP...", label: "MRP", type: "text" },
                    { name: "selling_price", placeholder: " price for selling ", label: "selling price", type: "text" }
                ],
                "product variations": [
                    { name: "color", placeholder: "e.g, black", label: "color", type: "text" },
                    { name: "price", placeholder: "e.g, ₹1500", label: "price", type: "text" },
                    { name: "stock", placeholder: "e.g, 10", label: "stock", type: "text" },
                ]
            }
        },
        appliances: {
            fans: {
                "Brand and model": [
                    { name: "brand", placeholder: "e.g., Bajaj", label: "Brand", type: "text" },
                    { name: "model", placeholder: "e.g., Maxima 1200mm", label: "Model", type: "text" },
                ],
                "Technical Specifications": [
                    { name: "fan_type", placeholder: "e.g., Ceiling Fan", label: "Fan Type", type: "text" },
                    { name: "sweep_size", placeholder: "e.g., 1200mm", label: "Sweep Size", type: "text" },
                    { name: "motor_type", placeholder: "e.g., Double Ball Bearing", label: "Motor Type", type: "text" },
                    { name: "rpm", placeholder: "e.g., 390 RPM", label: "RPM", type: "text" },
                    { name: "power_consumption", placeholder: "e.g., 75 Watts", label: "Power Consumption", type: "text" },
                    { name: "voltage", placeholder: "e.g., 220-240V", label: "Voltage", type: "text" },
                    { name: "frequency", placeholder: "e.g., 50 Hz", label: "Frequency", type: "text" },
                ],
                "Design Features": [
                    { name: "blade_material", placeholder: "e.g., Aluminum", label: "Blade Material", type: "text" },
                    { name: "number_of_blades", placeholder: "e.g., 3", label: "Number of Blades", type: "text" },
                    { name: "finish", placeholder: "e.g., Antique Copper", label: "Finish", type: "text" },
                    { name: "blade_design", placeholder: "e.g., Aerodynamically Designed", label: "Blade Design", type: "text" },
                ],
                "Control Features": [
                    { name: "speed_control", placeholder: "e.g., 4 Speed", label: "Speed Control", type: "text" },
                    { name: "remote_control", placeholder: "e.g., Yes", label: "Remote Control", type: "text" },
                    { name: "reverse_rotation", placeholder: "e.g., Yes", label: "Reverse Rotation", type: "text" },
                    { name: "timer", placeholder: "e.g., 4 Hour Timer", label: "Timer", type: "text" },
                ],
                "Installation Features": [
                    { name: "mounting_type", placeholder: "e.g., Down Rod Mount", label: "Mounting Type", type: "text" },
                    { name: "down_rod_length", placeholder: "e.g., 12 inches", label: "Down Rod Length", type: "text" },
                    { name: "ceiling_height_requirement", placeholder: "e.g., Minimum 8 feet", label: "Ceiling Height Requirement", type: "text" },
                ],
                "Dimensions & Weight": [
                    { name: "height", placeholder: "e.g., 45 cm", label: "Height", type: "text" },
                    { name: "diameter", placeholder: "e.g., 120 cm", label: "Diameter", type: "text" },
                    { name: "weight", placeholder: "e.g., 5.5 kg", label: "Weight", type: "text" },
                ],
                "Warranty": [
                    { name: "warranty_summary", placeholder: "e.g, 2 Years Manufacturer Warranty on Motor", label: "Warranty Summary", type: "textarea" },
                    { name: "domestic_warranty", placeholder: "e.g, 2 Years", label: "Domestic Warranty", type: "text" }
                ],
                "product Description": [
                    { name: "product Description", placeholder: " Describe your product...", label: "product Description", type: "textarea" }
                ],
                "product pricing": [
                    { name: "mrp", placeholder: " product MRP...", label: "MRP", type: "text" },
                    { name: "selling_price", placeholder: " price for selling ", label: "selling price", type: "text" }
                ],
                "product variations": [
                    { name: "color", placeholder: "e.g, brown", label: "color", type: "text" },
                    { name: "size", placeholder: "e.g, 1200mm", label: "size", type: "text" },
                    { name: "price", placeholder: "e.g, ₹3500", label: "price", type: "text" },
                    { name: "stock", placeholder: "e.g, 8", label: "stock", type: "text" },
                ]
            },
            microwave: {
                "Brand and model": [
                    { name: "brand", placeholder: "e.g., Samsung", label: "Brand", type: "text" },
                    { name: "model", placeholder: "e.g., MS23K3513AS", label: "Model", type: "text" },
                ],
                "Technical Specifications": [
                    { name: "microwave_type", placeholder: "e.g., Solo Microwave", label: "Microwave Type", type: "text" },
                    { name: "capacity", placeholder: "e.g., 23 Litres", label: "Capacity", type: "text" },
                    { name: "power_output", placeholder: "e.g., 800 Watts", label: "Power Output", type: "text" },
                    { name: "power_consumption", placeholder: "e.g., 1150 Watts", label: "Power Consumption", type: "text" },
                    { name: "voltage", placeholder: "e.g., 230V", label: "Voltage", type: "text" },
                    { name: "frequency", placeholder: "e.g., 50 Hz", label: "Frequency", type: "text" },
                ],
                "Control Features": [
                    { name: "control_type", placeholder: "e.g., Mechanical Dial", label: "Control Type", type: "text" },
                    { name: "power_levels", placeholder: "e.g., 6 Power Levels", label: "Power Levels", type: "text" },
                    { name: "timer", placeholder: "e.g., 35 Minutes", label: "Timer", type: "text" },
                    { name: "auto_cook_menus", placeholder: "e.g., 6 Auto Cook Menus", label: "Auto Cook Menus", type: "text" },
                    { name: "defrost_function", placeholder: "e.g., Auto Defrost", label: "Defrost Function", type: "text" },
                ],
                "Design Features": [
                    { name: "door_type", placeholder: "e.g., Push Button Door", label: "Door Type", type: "text" },
                    { name: "interior_material", placeholder: "e.g., Ceramic Enamel", label: "Interior Material", type: "text" },
                    { name: "exterior_material", placeholder: "e.g., Plastic", label: "Exterior Material", type: "text" },
                    { name: "turntable", placeholder: "e.g., Glass Turntable", label: "Turntable", type: "text" },
                    { name: "cavity_light", placeholder: "e.g., Yes", label: "Cavity Light", type: "text" },
                ],
                "Safety Features": [
                    { name: "child_safety_lock", placeholder: "e.g., Yes", label: "Child Safety Lock", type: "text" },
                    { name: "door_safety_lock", placeholder: "e.g., Yes", label: "Door Safety Lock", type: "text" },
                    { name: "overheat_protection", placeholder: "e.g., Yes", label: "Overheat Protection", type: "text" },
                ],
                "Dimensions & Weight": [
                    { name: "width", placeholder: "e.g., 48.9 cm", label: "Width", type: "text" },
                    { name: "height", placeholder: "e.g., 27.5 cm", label: "Height", type: "text" },
                    { name: "depth", placeholder: "e.g., 36.3 cm", label: "Depth", type: "text" },
                    { name: "weight", placeholder: "e.g., 11.5 kg", label: "Weight", type: "text" },
                ],
                "Warranty": [
                    { name: "warranty_summary", placeholder: "e.g, 1 Year Comprehensive Warranty + 5 Years Magnetron Warranty", label: "Warranty Summary", type: "textarea" },
                    { name: "domestic_warranty", placeholder: "e.g, 1 Year", label: "Domestic Warranty", type: "text" }
                ],
                "product Description": [
                    { name: "product Description", placeholder: " Describe your product...", label: "product Description", type: "textarea" }
                ],
                "product pricing": [
                    { name: "mrp", placeholder: " product MRP...", label: "MRP", type: "text" },
                    { name: "selling_price", placeholder: " price for selling ", label: "selling price", type: "text" }
                ],
                "product variations": [
                    { name: "color", placeholder: "e.g, silver", label: "color", type: "text" },
                    { name: "capacity", placeholder: "e.g, 23L", label: "capacity", type: "text" },
                    { name: "price", placeholder: "e.g, ₹8500", label: "price", type: "text" },
                    { name: "stock", placeholder: "e.g, 5", label: "stock", type: "text" },
                ]
            },
            ac: {
                "Brand and model": [
                    { name: "brand", placeholder: "e.g., Daikin", label: "Brand", type: "text" },
                    { name: "model", placeholder: "e.g., FTKP50TV", label: "Model", type: "text" },
                ],
                "Technical Specifications": [
                    { name: "ac_type", placeholder: "e.g., Split AC", label: "AC Type", type: "text" },
                    { name: "capacity", placeholder: "e.g., 1.5 Ton", label: "Capacity", type: "text" },
                    { name: "cooling_capacity", placeholder: "e.g., 5200 Watts", label: "Cooling Capacity", type: "text" },
                    { name: "power_consumption", placeholder: "e.g., 1600 Watts", label: "Power Consumption", type: "text" },
                    { name: "voltage", placeholder: "e.g., 220-240V", label: "Voltage", type: "text" },
                    { name: "frequency", placeholder: "e.g., 50 Hz", label: "Frequency", type: "text" },
                    { name: "star_rating", placeholder: "e.g., 5 Star", label: "Star Rating", type: "text" },
                ],
                "Performance Features": [
                    { name: "compressor_type", placeholder: "e.g., Inverter Compressor", label: "Compressor Type", type: "text" },
                    { name: "refrigerant", placeholder: "e.g., R32", label: "Refrigerant", type: "text" },
                    { name: "cooling_modes", placeholder: "e.g., Auto, Cool, Dry, Fan", label: "Cooling Modes", type: "text" },
                    { name: "fan_speeds", placeholder: "e.g., 4 Speeds", label: "Fan Speeds", type: "text" },
                    { name: "swing", placeholder: "e.g., Horizontal & Vertical", label: "Swing", type: "text" },
                    { name: "noise_level", placeholder: "e.g., <19 dB", label: "Noise Level", type: "text" },
                ],
                "Smart Features": [
                    { name: "wifi_connectivity", placeholder: "e.g., Yes", label: "WiFi Connectivity", type: "text" },
                    { name: "app_control", placeholder: "e.g., Daikin One Home", label: "App Control", type: "text" },
                    { name: "voice_control", placeholder: "e.g., Alexa, Google Assistant", label: "Voice Control", type: "text" },
                    { name: "smart_diagnosis", placeholder: "e.g., Yes", label: "Smart Diagnosis", type: "text" },
                ],
                "Control Features": [
                    { name: "remote_control", placeholder: "e.g., Yes", label: "Remote Control", type: "text" },
                    { name: "display", placeholder: "e.g., LED Display", label: "Display", type: "text" },
                    { name: "timer", placeholder: "e.g., 24 Hour Timer", label: "Timer", type: "text" },
                    { name: "sleep_mode", placeholder: "e.g., Yes", label: "Sleep Mode", type: "text" },
                ],
                "Filter & Air Quality": [
                    { name: "filter_type", placeholder: "e.g., PM 2.5 Filter", label: "Filter Type", type: "text" },
                    { name: "air_purification", placeholder: "e.g., Plasma Purifier", label: "Air Purification", type: "text" },
                    { name: "anti_bacterial", placeholder: "e.g., Anti-bacterial Filter", label: "Anti-bacterial", type: "text" },
                ],
                "Installation": [
                    { name: "installation_type", placeholder: "e.g., Wall Mounted", label: "Installation Type", type: "text" },
                    { name: "pipe_length", placeholder: "e.g., 3 meters", label: "Pipe Length", type: "text" },
                    { name: "room_size", placeholder: "e.g., 150 sq ft", label: "Suitable Room Size", type: "text" },
                ],
                "Dimensions & Weight": [
                    { name: "indoor_unit_dimensions", placeholder: "e.g., 770 x 285 x 225 mm", label: "Indoor Unit Dimensions", type: "text" },
                    { name: "outdoor_unit_dimensions", placeholder: "e.g., 675 x 550 x 320 mm", label: "Outdoor Unit Dimensions", type: "text" },
                    { name: "indoor_unit_weight", placeholder: "e.g., 8.5 kg", label: "Indoor Unit Weight", type: "text" },
                    { name: "outdoor_unit_weight", placeholder: "e.g., 28 kg", label: "Outdoor Unit Weight", type: "text" },
                ],
                "Warranty": [
                    { name: "warranty_summary", placeholder: "e.g, 1 Year Product Warranty + 5 Years Compressor Warranty", label: "Warranty Summary", type: "textarea" },
                    { name: "domestic_warranty", placeholder: "e.g, 1 Year", label: "Domestic Warranty", type: "text" }
                ],
                "product Description": [
                    { name: "product Description", placeholder: " Describe your product...", label: "product Description", type: "textarea" }
                ],
                "product pricing": [
                    { name: "mrp", placeholder: " product MRP...", label: "MRP", type: "text" },
                    { name: "selling_price", placeholder: " price for selling ", label: "selling price", type: "text" }
                ],
                "product variations": [
                    { name: "capacity", placeholder: "e.g, 1.5 Ton", label: "capacity", type: "text" },
                    { name: "star_rating", placeholder: "e.g, 5 Star", label: "star rating", type: "text" },
                    { name: "price", placeholder: "e.g, ₹45000", label: "price", type: "text" },
                    { name: "stock", placeholder: "e.g, 3", label: "stock", type: "text" },
                ]
            },
            tv: {
                "Brand and model": [
                    { name: "brand", placeholder: "e.g., Sony", label: "Brand", type: "text" },
                    { name: "model", placeholder: "e.g., Bravia XR-55X90J", label: "Model", type: "text" },
                ],
                "Technical Specifications": [
                    { name: "tv_type", placeholder: "e.g., Smart LED TV", label: "TV Type", type: "text" },
                    { name: "screen_size", placeholder: "e.g., 55 inch", label: "Screen Size", type: "text" },
                    { name: "resolution", placeholder: "e.g., 4K Ultra HD (3840 x 2160)", label: "Resolution", type: "text" },
                    { name: "display_technology", placeholder: "e.g., Full Array LED", label: "Display Technology", type: "text" },
                    { name: "refresh_rate", placeholder: "e.g., 120Hz", label: "Refresh Rate", type: "text" },
                    { name: "hdr_support", placeholder: "e.g., HDR10, Dolby Vision", label: "HDR Support", type: "text" },
                    { name: "color_gamut", placeholder: "e.g., 90% DCI-P3", label: "Color Gamut", type: "text" },
                ],
                "Smart Features": [
                    { name: "operating_system", placeholder: "e.g., Google TV", label: "Operating System", type: "text" },
                    { name: "processor", placeholder: "e.g., Cognitive Processor XR", label: "Processor", type: "text" },
                    { name: "ram", placeholder: "e.g., 4GB", label: "RAM", type: "text" },
                    { name: "storage", placeholder: "e.g., 16GB", label: "Internal Storage", type: "text" },
                    { name: "wifi", placeholder: "e.g., Wi-Fi 6", label: "WiFi", type: "text" },
                    { name: "bluetooth", placeholder: "e.g., Bluetooth 4.2", label: "Bluetooth", type: "text" },
                    { name: "voice_control", placeholder: "e.g., Google Assistant, Alexa", label: "Voice Control", type: "text" },
                ],
                "Audio Features": [
                    { name: "audio_output", placeholder: "e.g., 20W", label: "Audio Output", type: "text" },
                    { name: "speaker_configuration", placeholder: "e.g., 2.1 Channel", label: "Speaker Configuration", type: "text" },
                    { name: "audio_technology", placeholder: "e.g., Dolby Atmos, DTS", label: "Audio Technology", type: "text" },
                    { name: "subwoofer", placeholder: "e.g., Built-in", label: "Subwoofer", type: "text" },
                ],
                "Connectivity Features": [
                    { name: "hdmi_ports", placeholder: "e.g., 4 HDMI 2.1", label: "HDMI Ports", type: "text" },
                    { name: "usb_ports", placeholder: "e.g., 2 USB 2.0", label: "USB Ports", type: "text" },
                    { name: "ethernet", placeholder: "e.g., 1 LAN Port", label: "Ethernet", type: "text" },
                    { name: "av_input", placeholder: "e.g., 1 Composite", label: "AV Input", type: "text" },
                    { name: "optical_audio", placeholder: "e.g., 1 Digital Audio Output", label: "Optical Audio", type: "text" },
                    { name: "headphone_jack", placeholder: "e.g., 3.5mm", label: "Headphone Jack", type: "text" },
                ],
                "Gaming Features": [
                    { name: "gaming_mode", placeholder: "e.g., Yes", label: "Gaming Mode", type: "text" },
                    { name: "input_lag", placeholder: "e.g., <10ms", label: "Input Lag", type: "text" },
                    { name: "vrr_support", placeholder: "e.g., VRR, ALLM", label: "VRR Support", type: "text" },
                ],
                "Design Features": [
                    { name: "bezel_design", placeholder: "e.g., Ultra Slim Bezel", label: "Bezel Design", type: "text" },
                    { name: "stand_type", placeholder: "e.g., Center Stand", label: "Stand Type", type: "text" },
                    { name: "wall_mount_compatible", placeholder: "e.g., VESA 300x300", label: "Wall Mount Compatible", type: "text" },
                    { name: "remote_control", placeholder: "e.g., Voice Remote with Backlight", label: "Remote Control", type: "text" },
                ],
                "Power Features": [
                    { name: "power_consumption", placeholder: "e.g., 165W", label: "Power Consumption", type: "text" },
                    { name: "standby_power", placeholder: "e.g., <0.5W", label: "Standby Power", type: "text" },
                    { name: "voltage", placeholder: "e.g., 220-240V", label: "Voltage", type: "text" },
                    { name: "energy_rating", placeholder: "e.g., 4 Star", label: "Energy Rating", type: "text" },
                ],
                "Dimensions & Weight": [
                    { name: "width_with_stand", placeholder: "e.g., 123.0 cm", label: "Width (with stand)", type: "text" },
                    { name: "height_with_stand", placeholder: "e.g., 76.8 cm", label: "Height (with stand)", type: "text" },
                    { name: "depth_with_stand", placeholder: "e.g., 35.5 cm", label: "Depth (with stand)", type: "text" },
                    { name: "weight_with_stand", placeholder: "e.g., 18.9 kg", label: "Weight (with stand)", type: "text" },
                    { name: "width_without_stand", placeholder: "e.g., 123.0 cm", label: "Width (without stand)", type: "text" },
                    { name: "height_without_stand", placeholder: "e.g., 71.1 cm", label: "Height (without stand)", type: "text" },
                    { name: "weight_without_stand", placeholder: "e.g., 17.9 kg", label: "Weight (without stand)", type: "text" },
                ],
                "Warranty": [
                    { name: "warranty_summary", placeholder: "e.g, 1 Year Comprehensive Warranty + 1 Year Additional on Panel", label: "Warranty Summary", type: "textarea" },
                    { name: "domestic_warranty", placeholder: "e.g, 1 Year", label: "Domestic Warranty", type: "text" }
                ],
                "product Description": [
                    { name: "product Description", placeholder: " Describe your product...", label: "product Description", type: "textarea" }
                ],
                "product pricing": [
                    { name: "mrp", placeholder: " product MRP...", label: "MRP", type: "text" },
                    { name: "selling_price", placeholder: " price for selling ", label: "selling price", type: "text" }
                ],
                "product variations": [
                    { name: "screen_size", placeholder: "e.g, 55 inch", label: "screen size", type: "text" },
                    { name: "resolution", placeholder: "e.g, 4K", label: "resolution", type: "text" },
                    { name: "price", placeholder: "e.g, ₹85000", label: "price", type: "text" },
                    { name: "stock", placeholder: "e.g, 2", label: "stock", type: "text" },
                ]
            },
            refrigerators: {
                "Brand and model": [
                    { name: "brand", placeholder: "e.g., LG", label: "Brand", type: "text" },
                    { name: "model", placeholder: "e.g., GL-I292RPZX", label: "Model", type: "text" },
                ],

                "Technical Specifications": [
                    { name: "refrigerator_type", placeholder: "e.g., Double Door", label: "Refrigerator Type", type: "text" },
                    { name: "capacity", placeholder: "e.g., 260 Litres", label: "Capacity", type: "text" },
                    { name: "star_rating", placeholder: "e.g., 3 Star", label: "Star Rating", type: "text" },
                    { name: "cooling_technology", placeholder: "e.g., Frost Free", label: "Cooling Technology", type: "text" },
                    { name: "inverter_compressor", placeholder: "e.g., Smart Inverter", label: "Inverter Compressor", type: "text" },
                    { name: "voltage", placeholder: "e.g., 230V", label: "Voltage", type: "text" },
                    { name: "frequency", placeholder: "e.g., 50 Hz", label: "Frequency", type: "text" },
                ],

                "Design Features": [
                    { name: "shelf_type", placeholder: "e.g., Toughened Glass Shelves", label: "Shelf Type", type: "text" },
                    { name: "door_finish", placeholder: "e.g., Glossy Steel", label: "Door Finish", type: "text" },
                    { name: "handle_type", placeholder: "e.g., Pocket Handle", label: "Handle Type", type: "text" },
                    { name: "freezer_position", placeholder: "e.g., Top Freezer", label: "Freezer Position", type: "text" },
                    { name: "no_of_doors", placeholder: "e.g., 2", label: "Number of Doors", type: "text" },
                ],

                "Cooling & Performance Features": [
                    { name: "defrosting_type", placeholder: "e.g., Frost Free", label: "Defrosting Type", type: "text" },
                    { name: "temperature_control", placeholder: "e.g., Electronic Control", label: "Temperature Control", type: "text" },
                    { name: "moisture_control", placeholder: "e.g., Moist-N-Fresh", label: "Moisture Control", type: "text" },
                    { name: "ice_maker_type", placeholder: "e.g., Twist Ice Maker", label: "Ice Maker Type", type: "text" },
                ],

                "Convenience Features": [
                    { name: "door_lock", placeholder: "e.g., Yes", label: "Door Lock", type: "text" },
                    { name: "deodorizer", placeholder: "e.g., Yes", label: "Deodorizer", type: "text" },
                    { name: "convertible_modes", placeholder: "e.g., 5-in-1 Convertible", label: "Convertible Modes", type: "text" },
                    { name: "coolpad", placeholder: "e.g., Yes", label: "Coolpad", type: "text" },
                    { name: "interior_light", placeholder: "e.g., LED Light", label: "Interior Light", type: "text" },
                ],

                "Dimensions & Weight": [
                    { name: "width", placeholder: "e.g., 58 cm", label: "Width", type: "text" },
                    { name: "height", placeholder: "e.g., 157 cm", label: "Height", type: "text" },
                    { name: "depth", placeholder: "e.g., 70 cm", label: "Depth", type: "text" },
                    { name: "weight", placeholder: "e.g., 50 kg", label: "Weight", type: "text" },
                ],

                "Warranty": [
                    {
                        name: "warranty_summary",
                        placeholder: "e.g., 1 Year on Product & 10 Years on Compressor",
                        label: "Warranty Summary",
                        type: "textarea"
                    },
                    { name: "domestic_warranty", placeholder: "e.g., 1 Year", label: "Domestic Warranty", type: "text" }
                ],

                "product Description": [
                    {
                        name: "product Description",
                        placeholder: "Describe your product...",
                        label: "Product Description",
                        type: "textarea"
                    }
                ],

                "product pricing": [
                    { name: "mrp", placeholder: "Product MRP...", label: "MRP", type: "text" },
                    { name: "selling_price", placeholder: "Price for selling...", label: "Selling Price", type: "text" }
                ],

                "product variations": [
                    { name: "color", placeholder: "e.g., Silver", label: "Color", type: "text" },
                    { name: "capacity", placeholder: "e.g., 260L", label: "Capacity", type: "text" },
                    { name: "price", placeholder: "e.g., ₹22,999", label: "Price", type: "text" },
                    { name: "stock", placeholder: "e.g., 10", label: "Stock", type: "text" },
                ]
            }

        },
        leptops: {
            laptop: {
                "Brand and model": [
                    { name: "brand", placeholder: "e.g., Dell", label: "Brand", type: "text" },
                    { name: "model", placeholder: "e.g., XPS 13 9320", label: "Model", type: "text" },
                    { name: "series", placeholder: "e.g., XPS Series", label: "Series", type: "text" },
                ],
                "Technical Specifications": [
                    { name: "processor", placeholder: "e.g., Intel Core i7-1260P", label: "Processor", type: "text" },
                    { name: "processor_generation", placeholder: "e.g., 12th Gen", label: "Processor Generation", type: "text" },
                    { name: "ram", placeholder: "e.g., 16GB LPDDR5", label: "RAM", type: "text" },
                    { name: "storage", placeholder: "e.g., 512GB SSD", label: "Storage", type: "text" },
                    { name: "graphics", placeholder: "e.g., Intel Iris Xe", label: "Graphics", type: "text" },
                    { name: "operating_system", placeholder: "e.g., Windows 11 Home", label: "Operating System", type: "text" },
                ],
                "Display Features": [
                    { name: "screen_size", placeholder: "e.g., 13.4 inch", label: "Screen Size", type: "text" },
                    { name: "display_type", placeholder: "e.g., InfinityEdge Touch Display", label: "Display Type", type: "text" },
                    { name: "resolution", placeholder: "e.g., FHD+ (1920 x 1200)", label: "Resolution", type: "text" },
                    { name: "refresh_rate", placeholder: "e.g., 60Hz", label: "Refresh Rate", type: "text" },
                    { name: "brightness", placeholder: "e.g., 500 nits", label: "Brightness", type: "text" },
                    { name: "color_gamut", placeholder: "e.g., 100% sRGB", label: "Color Gamut", type: "text" },
                ],
                "Connectivity Features": [
                    { name: "wifi", placeholder: "e.g., Wi-Fi 6E", label: "WiFi", type: "text" },
                    { name: "bluetooth", placeholder: "e.g., Bluetooth 5.2", label: "Bluetooth", type: "text" },
                    { name: "usb_ports", placeholder: "e.g., 2 x Thunderbolt 4", label: "USB Ports", type: "text" },
                    { name: "audio_jack", placeholder: "e.g., 3.5mm Headphone/Microphone", label: "Audio Jack", type: "text" },
                    { name: "card_reader", placeholder: "e.g., microSD", label: "Card Reader", type: "text" },
                ],
                "Audio & Camera": [
                    { name: "speakers", placeholder: "e.g., Quad speakers with Waves MaxxAudio Pro", label: "Speakers", type: "text" },
                    { name: "microphone", placeholder: "e.g., Dual array microphones", label: "Microphone", type: "text" },
                    { name: "webcam", placeholder: "e.g., 720p HD Webcam", label: "Webcam", type: "text" },
                    { name: "camera_privacy", placeholder: "e.g., Privacy Shutter", label: "Camera Privacy", type: "text" },
                ],
                "Keyboard & Input": [
                    { name: "keyboard_type", placeholder: "e.g., Backlit Keyboard", label: "Keyboard Type", type: "text" },
                    { name: "trackpad", placeholder: "e.g., Precision Trackpad", label: "Trackpad", type: "text" },
                    { name: "fingerprint_reader", placeholder: "e.g., Yes", label: "Fingerprint Reader", type: "text" },
                ],
                "Battery & Power": [
                    { name: "battery_capacity", placeholder: "e.g., 51 Whr", label: "Battery Capacity", type: "text" },
                    { name: "battery_life", placeholder: "e.g., Up to 12 hours", label: "Battery Life", type: "text" },
                    { name: "charger", placeholder: "e.g., 65W USB-C Adapter", label: "Charger", type: "text" },
                    { name: "fast_charging", placeholder: "e.g., ExpressCharge", label: "Fast Charging", type: "text" },
                ],
                "Build & Design": [
                    { name: "material", placeholder: "e.g., CNC Machined Aluminum", label: "Material", type: "text" },
                    { name: "color", placeholder: "e.g., Platinum Silver", label: "Color", type: "text" },
                    { name: "build_quality", placeholder: "e.g., Premium Build", label: "Build Quality", type: "text" },
                ],
                "Dimensions & Weight": [
                    { name: "width", placeholder: "e.g., 295.7 mm", label: "Width", type: "text" },
                    { name: "depth", placeholder: "e.g., 199.04 mm", label: "Depth", type: "text" },
                    { name: "height", placeholder: "e.g., 13.99 mm", label: "Height", type: "text" },
                    { name: "weight", placeholder: "e.g., 1.27 kg", label: "Weight", type: "text" },
                ],
                "Warranty": [
                    { name: "warranty_summary", placeholder: "e.g, 1 Year Onsite Hardware Service + 1 Year Premium Support", label: "Warranty Summary", type: "textarea" },
                    { name: "domestic_warranty", placeholder: "e.g, 1 Year", label: "Domestic Warranty", type: "text" }
                ],
                "product Description": [
                    { name: "product Description", placeholder: " Describe your product...", label: "product Description", type: "textarea" }
                ],
                "product pricing": [
                    { name: "mrp", placeholder: " product MRP...", label: "MRP", type: "text" },
                    { name: "selling_price", placeholder: " price for selling ", label: "selling price", type: "text" }
                ],
                "product variations": [
                    { name: "processor", placeholder: "e.g, Intel i7", label: "processor", type: "text" },
                    { name: "ram", placeholder: "e.g, 16GB", label: "ram", type: "text" },
                    { name: "storage", placeholder: "e.g, 512GB SSD", label: "storage", type: "text" },
                    { name: "price", placeholder: "e.g, ₹125000", label: "price", type: "text" },
                    { name: "stock", placeholder: "e.g, 4", label: "stock", type: "text" },
                ]
            }
        },

    },

    accessories: {
        "mobile accessories": {
            chargers: {
                "Brand and model": [
                    { name: "brand", placeholder: "e.g., Samsung", label: "Brand", type: "text" },

                    { name: "model", placeholder: "fast pro...", label: "Model", type: "text" },
                ],

                "Warranty": [
                    { name: "Warranty_Summary", placeholder: "e.g, 1 Year Manufacturer Warranty for Device and 6 Months Manufacturer Warranty for Inbox Accessories", label: "Warranty Summary", type: "textarea" },
                    { name: "Domestic_Warranty", placeholder: "e.g, 1 Year", label: "Domestic Warranty", type: "text" }
                ],
                "product Description": [
                    { name: "product Description", placeholder: " Describe your product...", label: "product Description", type: "textarea" }
                ],
                "product pricing": [
                    { name: "mrp", placeholder: " product MRP...", label: "MRP", type: "text" },
                    { name: "selling_price", placeholder: " price for selling ", label: "selling price", type: "text" }
                ],

                "other": []

            },
            // cases and covers
            casesandcovers: {
                "cover name ": [
                    { name: "brand", placeholder: "Doubledicestore Back Cover for POCO C71", label: "Brand", type: "text" },
                ],

                "product Description": [
                    { name: "product Description", placeholder: " Describe your product...", label: "product Description", type: "textarea" }
                ],
                "product pricing": [
                    { name: "mrp", placeholder: " product MRP...", label: "MRP", type: "text" },
                    { name: "selling_price", placeholder: " price for selling ", label: "selling price", type: "text" }
                ],

                "Genral": [
                    { name: "Model number", placeholder: " designer c 71", label: " model number", type: "text" },

                    { name: "Designed for ", placeholder: " POCO C71", label: " designed for", type: "text" },

                    { name: "Brand color ", placeholder: " black ", label: "brand color ", type: "text" },

                ],
                other: []
            },


        },

        "laptop & computer accessories": {
            keyboards: {
                "Brand and model": [
                    { name: "brand", placeholder: "e.g., Ant Esports", label: "Brand", type: "text" },

                    { name: "model", placeholder: "MK1700 Membrane USB-A Connection", label: "Model", type: "text" },
                ],

                "Warranty": [
                    { name: "Warranty_Summary", placeholder: "e.g, 1 Year Manufacturer Warranty for Device and 6 Months Manufacturer Warranty for Inbox Accessories", label: "Warranty Summary", type: "textarea" },
                    { name: "Domestic_Warranty", placeholder: "e.g, 1 Year", label: "Domestic Warranty", type: "text" }
                ],
                "product Description": [
                    { name: "product Description", placeholder: " Describe your product...", label: "product Description", type: "textarea" }
                ],
                "product pricing": [
                    { name: "mrp", placeholder: " product MRP...", label: "MRP", type: "text" },
                    { name: "selling_price", placeholder: " price for selling ", label: "selling price", type: "text" }
                ],

                "Genral": [
                    { name: "Model Name", placeholder: "Ant Esports MK 1700 Wired Membrane Gaming", label: "Model Name", type: "text" },

                    { name: "Type", placeholder: "Gaming Keyboard", label: "Type", type: "text" },

                    { name: "Multimedia Keys", placeholder: "yes", label: "Multimedia Keys", type: "text" },

                    { name: "Backlight Color", placeholder: "Backlit RGB LED", label: "Backlight Color", type: "text" },

                    { name: "Switch Type", placeholder: "Membrane", label: "Switch Type", type: "text" },
                ]
            },


            "mouse": {
                "Brand and model": [
                    { name: "brand", placeholder: "e.g., ZEBRONICS", label: "Brand", type: "text" },

                    { name: "model", placeholder: "ZEB PHERO with DPI Switch, High Precision, Plug & Play, 4 Buttons Wired Ambidextrous Optical Gaming Mouse  (USB 2.0, RAINBOW LED)", label: "Model", type: "text" },
                ],

                "Warranty": [
                    { name: "Warranty_Summary", placeholder: "e.g, 1 Year Manufacturer Warranty for Device and 6 Months Manufacturer Warranty for Inbox Accessories", label: "Warranty Summary", type: "textarea" },
                    { name: "Domestic_Warranty", placeholder: "e.g, 1 Year", label: "Domestic Warranty", type: "text" }
                ],
                "product Description": [
                    { name: "product Description", placeholder: " Describe your product...", label: "product Description", type: "textarea" }
                ],
                "product pricing": [
                    { name: "mrp", placeholder: " product MRP...", label: "MRP", type: "text" },
                    { name: "selling_price", placeholder: " price for selling ", label: "selling price", type: "text" }
                ],

                "Genral": [

                    { name: "brand", placeholder: "ZEBRONICS", label: "ZEBRONICS", type: "text" },

                    { name: "Type", placeholder: "Gaming mouse", label: "Type", type: "text" },

                    { name: "Multimedia Keys", placeholder: "yes", label: "Multimedia Keys", type: "text" },

                    { name: "Backlight Color", placeholder: "Backlit RGB LED", label: "Backlight Color", type: "text" },

                    { name: "Bluetooth", placeholder: "no", label: "Bluetooth", type: "text" },

                    { name: "Interface", placeholder: "USB 2.0", label: "Interface", type: "text" },

                    { name: "Wired/Wireless", placeholder: "Wired/Wireless", label: "Wired/Wireless", type: "text" },
                ]
            }
        },

        "audio accessories": {
            speakers: {
                "Brand and model": [
                    {
                        "name": "brand",
                        "placeholder": "e.g., boAt, JBL, Sony",
                        "label": "Brand",
                        "type": "text"
                    },
                    {
                        "name": "model",
                        "placeholder": "e.g., boAt Stone 352, JBL Go 3",
                        "label": "Model",
                        "type": "text"
                    }
                ],

                "Warranty": [
                    {
                        "name": "Warranty_Summary",
                        "placeholder": "e.g., 1 Year Manufacturer Warranty",
                        "label": "Warranty Summary",
                        "type": "textarea"
                    },
                    {
                        "name": "Domestic_Warranty",
                        "placeholder": "e.g., 1 Year",
                        "label": "Domestic Warranty",
                        "type": "text"
                    }
                ],

                "Product Description": [
                    {
                        "name": "product_description",
                        "placeholder": "Describe your speaker...",
                        "label": "Product Description",
                        "type": "textarea"
                    }
                ],

                "Product Pricing": [
                    {
                        "name": "mrp",
                        "placeholder": "Product MRP...",
                        "label": "MRP",
                        "type": "text"
                    },
                    {
                        "name": "selling_price",
                        "placeholder": "Price for selling...",
                        "label": "Selling Price",
                        "type": "text"
                    }
                ],

                "General": [
                    {
                        "name": "Model_Name",
                        "placeholder": "e.g., Stone 352 Portable Bluetooth Speaker",
                        "label": "Model Name",
                        "type": "text"
                    },
                    {
                        "name": "Type",
                        "placeholder": "e.g., Bluetooth Speaker, Soundbar, Mini Speaker",
                        "label": "Type",
                        "type": "text"
                    },
                    {
                        "name": "Bluetooth_Version",
                        "placeholder": "e.g., 5.0",
                        "label": "Bluetooth Version",
                        "type": "text"
                    },
                    {
                        "name": "Power_Output",
                        "placeholder": "e.g., 10W, 20W, 60W",
                        "label": "Power Output (W)",
                        "type": "text"
                    },
                    {
                        "name": "Battery_Life",
                        "placeholder": "e.g., Up to 12 Hours Playback",
                        "label": "Battery Life",
                        "type": "text"
                    },
                    {
                        "name": "Water_Resistance",
                        "placeholder": "e.g., IPX5, IPX7",
                        "label": "Water Resistance Rating",
                        "type": "text"
                    },
                    {
                        "name": "Connectivity",
                        "placeholder": "e.g., Bluetooth, AUX, USB, FM",
                        "label": "Connectivity Options",
                        "type": "text"
                    },
                    {
                        "name": "Driver_Size",
                        "placeholder": "e.g., 52mm driver",
                        "label": "Driver Size",
                        "type": "text"
                    },
                    {
                        "name": "Charging_Time",
                        "placeholder": "e.g., 2 Hours",
                        "label": "Charging Time",
                        "type": "text"
                    }
                ]
            },
            "headphones": {
                "Brand and model": [
                    {
                        "name": "brand",
                        "placeholder": "e.g., boAt, Sony, JBL, Realme",
                        "label": "Brand",
                        "type": "text"
                    },
                    {
                        "name": "model",
                        "placeholder": "e.g., boAt Rockerz 450, Sony WH-CH720N",
                        "label": "Model",
                        "type": "text"
                    }
                ],

                "Warranty": [
                    {
                        "name": "Warranty_Summary",
                        "placeholder": "e.g., 1 Year Manufacturer Warranty",
                        "label": "Warranty Summary",
                        "type": "textarea"
                    },
                    {
                        "name": "Domestic_Warranty",
                        "placeholder": "e.g., 1 Year",
                        "label": "Domestic Warranty",
                        "type": "text"
                    }
                ],

                "Product Description": [
                    {
                        "name": "product_description",
                        "placeholder": "Describe your headphone...",
                        "label": "Product Description",
                        "type": "textarea"
                    }
                ],

                "Product Pricing": [
                    {
                        "name": "mrp",
                        "placeholder": "Product MRP...",
                        "label": "MRP",
                        "type": "text"
                    },
                    {
                        "name": "selling_price",
                        "placeholder": "Price for selling...",
                        "label": "Selling Price",
                        "type": "text"
                    }
                ],

                "General": [
                    {
                        "name": "Model_Name",
                        "placeholder": "e.g., Rockerz 450 Bluetooth Headset",
                        "label": "Model Name",
                        "type": "text"
                    },
                    {
                        "name": "Type",
                        "placeholder": "e.g., Wireless Headphones, Wired Earphones, Neckband, TWS",
                        "label": "Type",
                        "type": "text"
                    },
                    {
                        "name": "Headphone_Design",
                        "placeholder": "e.g., Over-Ear, On-Ear, In-Ear, Neckband",
                        "label": "Headphone Design",
                        "type": "text"
                    },
                    {
                        "name": "Bluetooth_Version",
                        "placeholder": "e.g., 5.0, 5.2, 5.3",
                        "label": "Bluetooth Version",
                        "type": "text"
                    },
                    {
                        "name": "Battery_Life",
                        "placeholder": "e.g., Up to 40 Hours Playback",
                        "label": "Battery Life",
                        "type": "text"
                    },
                    {
                        "name": "Charging_Time",
                        "placeholder": "e.g., 1.5 Hours",
                        "label": "Charging Time",
                        "type": "text"
                    },
                    {
                        "name": "Microphone",
                        "placeholder": "e.g., Yes / No / ENC Mic",
                        "label": "Microphone",
                        "type": "text"
                    },
                    {
                        "name": "Noise_Cancellation",
                        "placeholder": "e.g., ANC, ENC, Passive Noise Isolation",
                        "label": "Noise Cancellation Type",
                        "type": "text"
                    },
                    {
                        "name": "Driver_Size",
                        "placeholder": "e.g., 40mm drivers",
                        "label": "Driver Size",
                        "type": "text"
                    },
                    {
                        "name": "Water_Resistance",
                        "placeholder": "e.g., IPX4, IPX5",
                        "label": "Water Resistance Rating",
                        "type": "text"
                    },
                    {
                        "name": "Connectivity",
                        "placeholder": "e.g., Bluetooth, AUX, Type-C",
                        "label": "Connectivity Options",
                        "type": "text"
                    },
                    {
                        "name": "Compatibility",
                        "placeholder": "e.g., Android, iOS, Laptop, PC",
                        "label": "Compatibility",
                        "type": "text"
                    }
                ]
            }
        },

        "camera accessories": {
            "selfiesticksandmonopods": {
                "Brand and model": [
                    {
                        "name": "brand",
                        "placeholder": "e.g., Digitek, Xiaomi, Syvo, WeCool",
                        "label": "Brand",
                        "type": "text"
                    },
                    {
                        "name": "model",
                        "placeholder": "e.g., Digitek DTR 455, Syvo S-Blade, WeCool Selfie Stick Tripod",
                        "label": "Model",
                        "type": "text"
                    }
                ],

                "Warranty": [
                    {
                        "name": "Warranty_Summary",
                        "placeholder": "e.g., 6 Months Manufacturer Warranty",
                        "label": "Warranty Summary",
                        "type": "textarea"
                    },
                    {
                        "name": "Domestic_Warranty",
                        "placeholder": "e.g., 6 Months, 1 Year",
                        "label": "Domestic Warranty",
                        "type": "text"
                    }
                ],

                "Product Description": [
                    {
                        "name": "product_description",
                        "placeholder": "Describe your selfie stick or monopod...",
                        "label": "Product Description",
                        "type": "textarea"
                    }
                ],

                "Product Pricing": [
                    {
                        "name": "mrp",
                        "placeholder": "Product MRP...",
                        "label": "MRP",
                        "type": "text"
                    },
                    {
                        "name": "selling_price",
                        "placeholder": "Price for selling...",
                        "label": "Selling Price",
                        "type": "text"
                    }
                ],

                "General": [
                    {
                        "name": "Type",
                        "placeholder": "e.g., Selfie Stick, Tripod Selfie Stick, Monopod",
                        "label": "Type",
                        "type": "text"
                    },
                    {
                        "name": "Material",
                        "placeholder": "e.g., Aluminum, Stainless Steel, ABS Plastic",
                        "label": "Material",
                        "type": "text"
                    },
                    {
                        "name": "Mount_Type",
                        "placeholder": "e.g., Phone Holder, Camera Mount, GoPro Mount",
                        "label": "Mount Type",
                        "type": "text"
                    },
                    {
                        "name": "Compatible_Devices",
                        "placeholder": "e.g., Smartphones, Action Cameras, Compact Cameras",
                        "label": "Compatible Devices",
                        "type": "text"
                    },
                    {
                        "name": "Extended_Length",
                        "placeholder": "e.g., 1 meter, 110 cm, 160 cm",
                        "label": "Maximum Extended Length",
                        "type": "text"
                    },
                    {
                        "name": "Folded_Length",
                        "placeholder": "e.g., 18 cm, 22 cm",
                        "label": "Folded Length",
                        "type": "text"
                    },
                    {
                        "name": "Weight",
                        "placeholder": "e.g., 150g, 220g",
                        "label": "Weight",
                        "type": "text"
                    },
                    {
                        "name": "Bluetooth_Remote",
                        "placeholder": "e.g., Yes / No",
                        "label": "Bluetooth Remote Included",
                        "type": "text"
                    },
                    {
                        "name": "Battery",
                        "placeholder": "e.g., 50mAh Remote Battery, CR1632 Cell",
                        "label": "Battery (If Remote Included)",
                        "type": "text"
                    },
                    {
                        "name": "Rotation_Angle",
                        "placeholder": "e.g., 180°, 270°, 360°",
                        "label": "Rotation Angle",
                        "type": "text"
                    },
                    {
                        "name": "Tripod_Feature",
                        "placeholder": "e.g., Yes / No",
                        "label": "Tripod Included",
                        "type": "text"
                    },
                    {
                        "name": "Color",
                        "placeholder": "e.g., Black, Blue, Pink",
                        "label": "Color",
                        "type": "text"
                    },
                    {
                        "name": "Special_Features",
                        "placeholder": "e.g., Non-slip Grip, Lightweight, Wireless Remote, Tripod Stand",
                        "label": "Special Features",
                        "type": "textarea"
                    }
                ]
            },
            "cameralenses": {
                "Brand and model": [
                    {
                        "name": "brand",
                        "placeholder": "e.g., Canon, Nikon, Sony, Sigma, Tamron",
                        "label": "Brand",
                        "type": "text"
                    },
                    {
                        "name": "model",
                        "placeholder": "e.g., Canon EF 50mm f/1.8 STM, Sony 70-200mm f/2.8",
                        "label": "Model",
                        "type": "text"
                    }
                ],

                "Warranty": [
                    {
                        "name": "Warranty_Summary",
                        "placeholder": "e.g., 1 Year Manufacturer Warranty",
                        "label": "Warranty Summary",
                        "type": "textarea"
                    },
                    {
                        "name": "Domestic_Warranty",
                        "placeholder": "e.g., 1 Year",
                        "label": "Domestic Warranty",
                        "type": "text"
                    }
                ],

                "Product Description": [
                    {
                        "name": "product_description",
                        "placeholder": "Describe your camera lens...",
                        "label": "Product Description",
                        "type": "textarea"
                    }
                ],

                "Product Pricing": [
                    {
                        "name": "mrp",
                        "placeholder": "Product MRP...",
                        "label": "MRP",
                        "type": "text"
                    },
                    {
                        "name": "selling_price",
                        "placeholder": "Price for selling...",
                        "label": "Selling Price",
                        "type": "text"
                    }
                ],

                "General": [
                    {
                        "name": "Lens_Type",
                        "placeholder": "e.g., Prime Lens, Zoom Lens, Macro Lens, Wide Angle Lens, Telephoto Lens",
                        "label": "Lens Type",
                        "type": "text"
                    },
                    {
                        "name": "Focal_Length",
                        "placeholder": "e.g., 50mm, 24-70mm, 70-200mm",
                        "label": "Focal Length",
                        "type": "text"
                    },
                    {
                        "name": "Aperture",
                        "placeholder": "e.g., f/1.8, f/2.8, f/4",
                        "label": "Maximum Aperture",
                        "type": "text"
                    },
                    {
                        "name": "Mount_Type",
                        "placeholder": "e.g., Canon EF, Nikon F, Sony E, Fujifilm X",
                        "label": "Camera Mount Type",
                        "type": "text"
                    },
                    {
                        "name": "Sensor_Compatibility",
                        "placeholder": "e.g., Full Frame, APS-C",
                        "label": "Sensor Compatibility",
                        "type": "text"
                    },
                    {
                        "name": "Image_Stabilization",
                        "placeholder": "e.g., Yes / No",
                        "label": "Image Stabilization (IS/VR/OSS)",
                        "type": "text"
                    },
                    {
                        "name": "Minimum_Focus_Distance",
                        "placeholder": "e.g., 0.35m, 1m",
                        "label": "Minimum Focus Distance",
                        "type": "text"
                    },
                    {
                        "name": "Filter_Size",
                        "placeholder": "e.g., 49mm, 67mm, 82mm",
                        "label": "Filter Thread Size",
                        "type": "text"
                    },
                    {
                        "name": "Lens_Construction",
                        "placeholder": "e.g., 7 Elements in 5 Groups",
                        "label": "Lens Construction",
                        "type": "text"
                    },
                    {
                        "name": "Weight",
                        "placeholder": "e.g., 160g, 450g, 1200g",
                        "label": "Weight",
                        "type": "text"
                    },
                    {
                        "name": "Dimensions",
                        "placeholder": "e.g., 70mm x 45mm",
                        "label": "Dimensions",
                        "type": "text"
                    },
                    {
                        "name": "Special_Features",
                        "placeholder": "e.g., Weather Sealed, Silent Autofocus, Bokeh Effect, Nano Coating",
                        "label": "Special Features",
                        "type": "textarea"
                    }
                ]
            }
        },

        "car electronic accessories": {
            "carchargers": {
                "Brand and model": [
                    { "name": "brand", "placeholder": "e.g., Portronics, Ambrane, Xiaomi", "label": "Brand", "type": "text" },
                    { "name": "model", "placeholder": "e.g., Portronics Car Power 3, Ambrane ACC-74", "label": "Model", "type": "text" }
                ],

                "Warranty": [
                    { "name": "Warranty_Summary", "placeholder": "e.g., 6 Months Manufacturer Warranty", "label": "Warranty Summary", "type": "textarea" },
                    { "name": "Domestic_Warranty", "placeholder": "e.g., 6 Months, 1 Year", "label": "Domestic Warranty", "type": "text" }
                ],

                "Product Description": [
                    { "name": "product_description", "placeholder": "Describe your car charger...", "label": "Product Description", "type": "textarea" }
                ],

                "Product Pricing": [
                    { "name": "mrp", "placeholder": "Product MRP...", "label": "MRP", "type": "text" },
                    { "name": "selling_price", "placeholder": "Price for selling...", "label": "Selling Price", "type": "text" }
                ],

                "General": [
                    { "name": "Type", "placeholder": "e.g., Single Port, Dual Port, Fast Charger, PD Charger", "label": "Type", "type": "text" },
                    { "name": "Output", "placeholder": "e.g., 12W, 18W, 30W, 45W", "label": "Output Power (W)", "type": "text" },
                    { "name": "USB_Type", "placeholder": "e.g., USB-A, USB-C, PD, QC 3.0", "label": "USB Port Type", "type": "text" },
                    { "name": "Input", "placeholder": "e.g., DC 12–24V", "label": "Input Voltage", "type": "text" },
                    { "name": "Cable_Included", "placeholder": "Yes / No", "label": "Cable Included", "type": "text" },
                    { "name": "Compatible_Devices", "placeholder": "e.g., Smartphones, Tablets, GPS", "label": "Compatible Devices", "type": "text" },
                    { "name": "Safety_Features", "placeholder": "e.g., Short Circuit Protection, Overheat Protection", "label": "Safety Features", "type": "textarea" }
                ]
            },

            "carbluetooth": {
                "Brand and model": [
                    { "name": "brand", "placeholder": "e.g., Portronics, JBL, Mi", "label": "Brand", "type": "text" },
                    { "name": "model", "placeholder": "e.g., Portronics Auto 16, JBL Car BT Receiver", "label": "Model", "type": "text" }
                ],

                "Warranty": [
                    { "name": "Warranty_Summary", "placeholder": "e.g., 1 Year Warranty", "label": "Warranty Summary", "type": "textarea" },
                    { "name": "Domestic_Warranty", "placeholder": "e.g., 6 Months, 1 Year", "label": "Domestic Warranty", "type": "text" }
                ],

                "Product Description": [
                    { "name": "product_description", "placeholder": "Describe your Bluetooth receiver...", "label": "Product Description", "type": "textarea" }
                ],

                "Product Pricing": [
                    { "name": "mrp", "placeholder": "Product MRP...", "label": "MRP", "type": "text" },
                    { "name": "selling_price", "placeholder": "Price for selling...", "label": "Selling Price", "type": "text" }
                ],

                "General": [
                    { "name": "Bluetooth_Version", "placeholder": "e.g., Bluetooth 5.0, 5.3", "label": "Bluetooth Version", "type": "text" },
                    { "name": "Connectivity", "placeholder": "e.g., Aux, USB", "label": "Connectivity Type", "type": "text" },
                    { "name": "Built_in_Mic", "placeholder": "Yes / No", "label": "Built-in Microphone", "type": "text" },
                    { "name": "Noise_Cancellation", "placeholder": "e.g., Yes / No", "label": "Noise Cancellation", "type": "text" },
                    { "name": "Battery", "placeholder": "e.g., 6 Hours, USB Powered", "label": "Battery/Power", "type": "text" },
                    { "name": "Range", "placeholder": "e.g., 10m", "label": "Bluetooth Range", "type": "text" },
                    { "name": "Special_Features", "placeholder": "e.g., Hands-Free Calling, Auto Connect", "label": "Special Features", "type": "textarea" }
                ]
            },

            "dashcameras": {
                "Brand and model": [
                    { "name": "brand", "placeholder": "e.g., DDPAI, Qubo, 70mai, RedTape", "label": "Brand", "type": "text" },
                    { "name": "model", "placeholder": "e.g., 70mai A810, DDPAI Mini Pro, Qubo Dash Cam", "label": "Model", "type": "text" }
                ],

                "Warranty": [
                    { "name": "Warranty_Summary", "placeholder": "e.g., 1 Year Warranty", "label": "Warranty Summary", "type": "textarea" },
                    { "name": "Domestic_Warranty", "placeholder": "e.g., 1 Year", "label": "Domestic Warranty", "type": "text" }
                ],

                "Product Description": [
                    { "name": "product_description", "placeholder": "Describe your dash camera...", "label": "Product Description", "type": "textarea" }
                ],

                "Product Pricing": [
                    { "name": "mrp", "placeholder": "Product MRP...", "label": "MRP", "type": "text" },
                    { "name": "selling_price", "placeholder": "Price for selling...", "label": "Selling Price", "type": "text" }
                ],

                "General": [
                    { "name": "Resolution", "placeholder": "e.g., 1080p, 2K, 4K", "label": "Video Resolution", "type": "text" },
                    { "name": "Lens_Angle", "placeholder": "e.g., 120°, 140°, 170° Wide Angle", "label": "Lens Angle", "type": "text" },
                    { "name": "Display", "placeholder": "e.g., 2-inch LCD / No Display", "label": "Display", "type": "text" },
                    { "name": "Connectivity", "placeholder": "e.g., WiFi, App Support, Bluetooth", "label": "Connectivity", "type": "text" },
                    { "name": "Storage_Type", "placeholder": "e.g., microSD up to 256GB", "label": "Storage Type", "type": "text" },
                    { "name": "Night_Vision", "placeholder": "Yes / No", "label": "Night Vision", "type": "text" },
                    { "name": "Parking_Mode", "placeholder": "Yes / No", "label": "Parking Mode", "type": "text" },
                    { "name": "G_Sensor", "placeholder": "Yes / No", "label": "G-Sensor", "type": "text" },
                    { "name": "Power_Source", "placeholder": "e.g., Car Charger, Hardwire Kit", "label": "Power Source", "type": "text" },
                    { "name": "Microphone", "placeholder": "Yes / No", "label": "Audio Recording", "type": "text" },
                    { "name": "GPS", "placeholder": "Yes / No (if supported)", "label": "Built-in GPS", "type": "text" },
                    { "name": "Special_Features", "placeholder": "e.g., Loop Recording, Motion Detection, Voice Control", "label": "Special Features", "type": "textarea" }
                ]
            }
        }



    }
};


// ! Updated variation configurations to match the new categories
const productVariationConfigs = {
    electronics: {
        mobiles: {
            smartphone: [
                { name: "color", label: "Color", placeholder: "e.g., Black", type: "text" },
                { name: "price", label: "Price", placeholder: "e.g., ₹5000", type: "text" },
                { name: "stock", label: "Stock", placeholder: "e.g., 10", type: "number" },
                { name: "memory", label: "memory", placeholder: "e.g., 8GB + 128GB", type: "text" }
            ],
            featurephone: [
                { name: "color", label: "Color", placeholder: "e.g., Black", type: "text" },
                { name: "price", label: "Price", placeholder: "e.g., ₹1500", type: "text" },
                { name: "stock", label: "Stock", placeholder: "e.g., 10", type: "number" }
            ]
        },
        appliances: {
            fans: [
                { name: "color", label: "Color", placeholder: "e.g., Brown", type: "text" },
                { name: "size", label: "Size", placeholder: "e.g., 1200mm", type: "select", options: ["900mm", "1050mm", "1200mm", "1400mm"] },
                { name: "price", label: "Price", placeholder: "e.g., ₹3500", type: "text" },
                { name: "stock", label: "Stock", placeholder: "e.g., 8", type: "number" }
            ],
            microwave: [
                { name: "color", label: "Color", placeholder: "e.g., Silver", type: "text" },
                { name: "capacity", label: "Capacity", placeholder: "e.g., 23L", type: "select", options: ["17L", "20L", "23L", "25L", "28L", "30L"] },
                { name: "price", label: "Price", placeholder: "e.g., ₹8500", type: "text" },
                { name: "stock", label: "Stock", placeholder: "e.g., 5", type: "number" }
            ],
            ac: [
                { name: "capacity", label: "Capacity", placeholder: "e.g., 1.5 Ton", type: "select", options: ["1 Ton", "1.5 Ton", "2 Ton", "2.5 Ton"] },
                { name: "star_rating", label: "Star Rating", placeholder: "e.g., 5 Star", type: "select", options: ["3 Star", "4 Star", "5 Star"] },
                { name: "price", label: "Price", placeholder: "e.g., ₹45000", type: "text" },
                { name: "stock", label: "Stock", placeholder: "e.g., 3", type: "number" }
            ],
            tv: [
                { name: "screen_size", label: "Screen Size", placeholder: "e.g., 55 inch", type: "select", options: ["32 inch", "43 inch", "50 inch", "55 inch", "65 inch", "75 inch"] },
                { name: "resolution", label: "Resolution", placeholder: "e.g., 4K", type: "select", options: ["HD", "Full HD", "4K", "8K"] },
                { name: "price", label: "Price", placeholder: "e.g., ₹85000", type: "text" },
                { name: "stock", label: "Stock", placeholder: "e.g., 2", type: "number" }
            ],
            refrigerators: [
                {
                    name: "capacity",
                    label: "Capacity",
                    placeholder: "e.g., 260L",
                    type: "select",
                    options: ["190L", "210L", "240L", "260L", "300L", "340L", "420L"]
                },
                {
                    name: "door_type",
                    label: "Door Type",
                    placeholder: "e.g., Double Door",
                    type: "select",
                    options: ["Single Door", "Double Door", "Triple Door", "Side-by-Side", "French Door"]
                },
                {
                    name: "star_rating",
                    label: "Star Rating",
                    placeholder: "e.g., 3 Star",
                    type: "select",
                    options: ["1 Star", "2 Star", "3 Star", "4 Star", "5 Star"]
                },
                {
                    name: "color",
                    label: "Color",
                    placeholder: "e.g., Silver",
                    type: "select",
                    options: ["Silver", "Black", "Red", "Blue", "Steel Finish", "Grey"]
                },
                {
                    name: "price",
                    label: "Price",
                    placeholder: "e.g., ₹24000",
                    type: "text"
                },
                {
                    name: "stock",
                    label: "Stock",
                    placeholder: "e.g., 5",
                    type: "number"
                }
            ]

        },
        computers: {
            laptop: [
                { name: "processor", label: "Processor", placeholder: "e.g., Intel i7", type: "select", options: ["Intel i3", "Intel i5", "Intel i7", "Intel i9", "AMD Ryzen 5", "AMD Ryzen 7"] },
                { name: "ram", label: "RAM", placeholder: "e.g., 16GB", type: "select", options: ["4GB", "8GB", "16GB", "32GB"] },
                { name: "storage", label: "Storage", placeholder: "e.g., 512GB SSD", type: "select", options: ["256GB SSD", "512GB SSD", "1TB SSD", "1TB HDD", "2TB HDD"] },
                { name: "price", label: "Price", placeholder: "e.g., ₹125000", type: "text" },
                { name: "stock", label: "Stock", placeholder: "e.g., 4", type: "number" }
            ]
        }
    }
};


export { categoryFields, productVariationConfigs };
export default categories;
