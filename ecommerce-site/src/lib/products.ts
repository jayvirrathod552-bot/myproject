export type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  category: "trending" | "under-499" | "premium" | "problem-solving";
  image: string;
  rating: number;
  reviews: number;
  benefits: string[];
  stock: number;
};

export const products: Product[] = [
  {
    "id": "1",
    "name": "Elite Leather Messenger Bag",
    "description": "The perfect blend of style and utility. Crafted from premium full-grain leather, this messenger bag features a padded laptop compartment and multiple organizer pockets for your daily essentials.",
    "price": 1647,
    "originalPrice": 1991,
    "category": "trending",
    "image": "/images/products/messenger-bag-1.png",
    "rating": 4.5,
    "reviews": 1014,
    "benefits": [
      "Genuine Full-Grain Leather",
      "Padded 15.6-inch Laptop Sleeve",
      "Water-Resistant Lining"
    ],
    "stock": 7
  },
  {
    "id": "2",
    "name": "Parisian Chic Handbag",
    "description": "Elegant and timeless design for the modern woman. Featuring high-quality pebble grain leather and gold-tone hardware that complements any outfit from day to night.",
    "price": 2315,
    "originalPrice": 2688,
    "category": "trending",
    "image": "/images/products/handbag-2.png",
    "rating": 4.5,
    "reviews": 16,
    "benefits": [
      "Premium Pebble Grain Leather",
      "Spacious Interior Dividers",
      "Anti-Scratch Protection"
    ],
    "stock": 10
  },
  {
    "id": "3",
    "name": "Ultra-Durable Duffel Bag",
    "description": "The ultimate travel and gym companion. Made from heavy-duty waterproof canvas with reinforced stitching to withstand the toughest journeys while looking effortlessly cool.",
    "price": 2333,
    "originalPrice": 2897,
    "category": "trending",
    "image": "/images/products/duffel-bag-3.png",
    "rating": 4.6,
    "reviews": 319,
    "benefits": [
      "Heavy-Duty Waterproof Canvas",
      "Separate Shoe Compartment",
      "Reinforced Shoulder Straps"
    ],
    "stock": 11
  },
  {
    "id": "4",
    "name": "Titan Smart Watch Pro",
    "description": "Next-generation smart watch with a stunning AMOLED display, advanced health tracking, and 10-day battery life. Stay connected and stylish.",
    "price": 4167,
    "originalPrice": 5555,
    "category": "trending",
    "image": "https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?auto=format&fit=crop&q=80&w=400",
    "rating": 4.1,
    "reviews": 205,
    "benefits": [
      "Blood Oxygen Monitoring",
      "100+ Sports Modes",
      "Always-on Display"
    ],
    "stock": 39
  },
  {
    "id": "5",
    "name": "Heritage Analog Watch",
    "description": "A timeless classic for the sophisticated individual. Featuring a genuine leather strap and a precision Japanese movement.",
    "price": 4580,
    "originalPrice": 6273,
    "category": "trending",
    "image": "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&q=80&w=400",
    "rating": 4.2,
    "reviews": 1289,
    "benefits": [
      "Genuine Leather Strap",
      "Scratch-Resistant Glass",
      "5 ATM Water Resistance"
    ],
    "stock": 11
  },
  {
    "id": "6",
    "name": "PureSound Wireless Earbuds",
    "description": "Experience crystal clear audio with deep bass and active noise cancellation. These earbuds offer a snug fit for all-day comfort and a sleek charging case that fits in your pocket.",
    "price": 1515,
    "originalPrice": 1801,
    "category": "trending",
    "image": "/images/products/wireless-earbuds-6.png",
    "rating": 4.3,
    "reviews": 984,
    "benefits": [
      "Active Noise Cancellation",
      "30-Hour Total Battery Life",
      "IPX7 Waterproof Rating"
    ],
    "stock": 3
  },
  {
    "id": "7",
    "name": "Studio Over-Ear Headphones",
    "description": "Professional-grade audio with deep bass and crisp highs. Perfect for music lovers and professionals who demand the best.",
    "price": 3635,
    "originalPrice": 4969,
    "category": "trending",
    "image": "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=400",
    "rating": 4.2,
    "reviews": 1916,
    "benefits": [
      "Active Noise Cancellation",
      "40-Hour Battery Life",
      "Memory Foam Ear Cups"
    ],
    "stock": 37
  },
  {
    "id": "8",
    "name": "Lumina LED Desk Lamp",
    "description": "Modern minimalist desk lamp with adjustable brightness and color temperature. Features a flexible neck and a built-in USB charging port for your devices.",
    "price": 755,
    "originalPrice": 862,
    "category": "problem-solving",
    "image": "/images/products/desk-lamp-8.png",
    "rating": 4.4,
    "reviews": 214,
    "benefits": [
      "Adjustable Color Modes",
      "Built-in USB Charge Port",
      "Eye-Care LED Technology"
    ],
    "stock": 16
  },
  {
    "id": "9",
    "name": "Velocity Portable Power Bank",
    "description": "Ultra-slim 20,000mAh portable charger with fast charging capabilities. Compact enough to fit in your pocket, powerful enough to charge your phone multiple times.",
    "price": 810,
    "originalPrice": 1087,
    "category": "problem-solving",
    "image": "/images/products/portable-charger-9.png",
    "rating": 4.6,
    "reviews": 1847,
    "benefits": [
      "20,000mAh High Capacity",
      "Dual Fast-Charging Ports",
      "Compact Travel-Ready Size"
    ],
    "stock": 29
  },
  {
    "id": "10",
    "name": "ZenFlow Eco Yoga Mat",
    "description": "Eco-friendly TPE yoga mat with superior grip and cushioning. Perfect for all levels of yoga and fitness enthusiasts.",
    "price": 499,
    "originalPrice": 699,
    "category": "under-499",
    "image": "/images/products/yoga-mat-10.png",
    "rating": 4.5,
    "reviews": 1222,
    "benefits": [
      "Eco-Friendly TPE Material",
      "Non-Slip Double Sided",
      "6mm High-Density Cushion"
    ],
    "stock": 33
  },
  {
    "id": "11",
    "name": "AquaShield Insulated Bottle",
    "description": "High-grade stainless steel water bottle that keeps drinks cold for 24 hours and hot for 12 hours. Features a leak-proof cap and a durable powder-coated finish.",
    "price": 347,
    "originalPrice": 400,
    "category": "under-499",
    "image": "/images/products/water-bottle-11.png",
    "rating": 4.6,
    "reviews": 506,
    "benefits": [
      "Vacuum Insulation Tech",
      "100% BPA Free Materials",
      "Double-Walled Steel"
    ],
    "stock": 9
  },
  {
    "id": "12",
    "name": "Swift Gaming Mouse 12",
    "description": "Premium quality Gaming Mouse designed for modern lifestyles. High performance meets elegant design in this Swift series.",
    "price": 3547,
    "originalPrice": 4505,
    "category": "trending",
    "image": "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&q=80&w=400",
    "rating": 4.3,
    "reviews": 1050,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 3
  },
  {
    "id": "13",
    "name": "Swift Mechanical Keyboard 13",
    "description": "Premium quality Mechanical Keyboard designed for modern lifestyles. High performance meets elegant design in this Swift series.",
    "price": 5211,
    "originalPrice": 6699,
    "category": "trending",
    "image": "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?auto=format&fit=crop&q=80&w=400",
    "rating": 4.2,
    "reviews": 438,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 48
  },
  {
    "id": "14",
    "name": "Swift Smartphone 14",
    "description": "Premium quality Smartphone designed for modern lifestyles. High performance meets elegant design in this Swift series.",
    "price": 53901,
    "originalPrice": 68296,
    "category": "trending",
    "image": "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&q=80&w=400",
    "rating": 4.2,
    "reviews": 1970,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 34
  },
  {
    "id": "15",
    "name": "Titan Ultra Laptop",
    "description": "Powerful performance in a sleek aluminum body. Features the latest processor and a brilliant Retina-style display.",
    "price": 52773,
    "originalPrice": 72067,
    "category": "trending",
    "image": "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&q=80&w=400",
    "rating": 4.6,
    "reviews": 267,
    "benefits": [
      "Ultra-Fast Processor",
      "16GB RAM / 512GB SSD",
      "Backlit Keyboard"
    ],
    "stock": 34
  },
  {
    "id": "16",
    "name": "GripMaster Adjustable Gripper",
    "description": "Strengthen your forearms and hands with this adjustable resistance gripper. Ranges from 10kg to 60kg, perfect for athletes and beginners alike.",
    "price": 301,
    "originalPrice": 376,
    "category": "under-499",
    "image": "/images/products/hand-gripper-16.png",
    "rating": 4.8,
    "reviews": 1336,
    "benefits": [
      "Adjustable Resistance Dial",
      "Ergonomic Non-Slip Grip",
      "Compact and Portable"
    ],
    "stock": 40
  },
  {
    "id": "17",
    "name": "Modern Resistance Band 17",
    "description": "Premium quality Resistance Band designed for modern lifestyles. High performance meets elegant design in this Modern series.",
    "price": 616,
    "originalPrice": 703,
    "category": "trending",
    "image": "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=400&q=80",
    "rating": 4.5,
    "reviews": 1128,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 28
  },
  {
    "id": "18",
    "name": "Titan Dumbbells 18",
    "description": "Premium quality Dumbbells designed for modern lifestyles. High performance meets elegant design in this Titan series.",
    "price": 2104,
    "originalPrice": 2548,
    "category": "trending",
    "image": "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=400&q=80",
    "rating": 4.8,
    "reviews": 628,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 19
  },
  {
    "id": "19",
    "name": "Zen Classic Sunglasses",
    "description": "Polarized lenses with a stylish vintage frame. Protect your eyes while looking your best in any light.",
    "price": 808,
    "originalPrice": 900,
    "category": "trending",
    "image": "https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&q=80&w=400",
    "rating": 4.8,
    "reviews": 1571,
    "benefits": [
      "UV400 Protection",
      "Polarized Lenses",
      "Durable Frame"
    ],
    "stock": 12
  },
  {
    "id": "20",
    "name": "Vault RFID Blocking Wallet",
    "description": "Protect your cards from digital theft with this slim and stylish leather wallet. Crafted for minimalist carry while maximizing security and durability.",
    "price": 423,
    "originalPrice": 553,
    "category": "under-499",
    "image": "/images/products/wallet-20.png",
    "rating": 4.5,
    "reviews": 1099,
    "benefits": [
      "RFID Security Shield",
      "Slim Minimalist Profile",
      "Genuine Top-Grain Leather"
    ],
    "stock": 11
  },
  {
    "id": "21",
    "name": "NovaShield Matte Phone Case",
    "description": "A translucent matte phone case that offers military-grade drop protection without the bulk. Soft-touch finish feels great in hand and resists fingerprints.",
    "price": 230,
    "originalPrice": 321,
    "category": "under-499",
    "image": "/images/products/phone-case-21.png",
    "rating": 4.6,
    "reviews": 544,
    "benefits": [
      "Military-Grade Protection",
      "Anti-Fingerprint Finish",
      "Slim MagSafe Compatible"
    ],
    "stock": 48
  },
  {
    "id": "22",
    "name": "Elevate Adjustable Laptop Stand",
    "description": "Improve your posture and productivity with this ergonomic aluminum stand. Fully adjustable height and angle to provide the perfect viewing position for any laptop.",
    "price": 1524,
    "originalPrice": 1996,
    "category": "problem-solving",
    "image": "/images/products/laptop-stand-22.png",
    "rating": 4.5,
    "reviews": 427,
    "benefits": [
      "Ergonomic Height Adjust",
      "Lightweight Aluminum Build",
      "Non-Slip Protective Pads"
    ],
    "stock": 20
  },
  {
    "id": "23",
    "name": "Sonic Boom Speaker",
    "description": "Portable Bluetooth speaker with 360-degree sound and deep bass. Waterproof and perfect for any outdoor adventure.",
    "price": 2296,
    "originalPrice": 2733,
    "category": "trending",
    "image": "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&q=80&w=400",
    "rating": 4.5,
    "reviews": 790,
    "benefits": [
      "IPX7 Waterproof",
      "20-Hour Playtime",
      "Stereo Pairing"
    ],
    "stock": 18
  },
  {
    "id": "24",
    "name": "Barista Pro Coffee Maker",
    "description": "Brew café-quality coffee at home with ease. Features a built-in grinder and milk frother for the perfect latte.",
    "price": 6277,
    "originalPrice": 8658,
    "category": "trending",
    "image": "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=80&w=400",
    "rating": 4.7,
    "reviews": 1522,
    "benefits": [
      "Built-in Grinder",
      "Milk Frother Included",
      "Programmable Timer"
    ],
    "stock": 36
  },
  {
    "id": "25",
    "name": "PureAir Smart Purifier",
    "description": "Clean and fresh air for your home. Features a HEPA filter that removes 99.9% of airborne particles and allergens.",
    "price": 14163,
    "originalPrice": 19106,
    "category": "trending",
    "image": "https://images.unsplash.com/photo-1585771724684-38269d6639fd?auto=format&fit=crop&q=80&w=400",
    "rating": 4.3,
    "reviews": 532,
    "benefits": [
      "True HEPA Filter",
      "Smart App Control",
      "Quiet Sleep Mode"
    ],
    "stock": 44
  },
  {
    "id": "26",
    "name": "ZenMist Aroma Humidifier",
    "description": "Create a peaceful atmosphere in your home with this ultrasonic cool mist humidifier. Features a beautiful wood-grain finish and a soft LED night light.",
    "price": 1455,
    "originalPrice": 1678,
    "category": "problem-solving",
    "image": "/images/products/humidifier-26.png",
    "rating": 4.3,
    "reviews": 1390,
    "benefits": [
      "Ultrasonic Quiet Mist",
      "7-Color LED Night Light",
      "Auto-Shutoff Safety"
    ],
    "stock": 35
  },
  {
    "id": "27",
    "name": "Pro Fitness Tracker 27",
    "description": "Premium quality Fitness Tracker designed for modern lifestyles. High performance meets elegant design in this Pro series.",
    "price": 3960,
    "originalPrice": 4685,
    "category": "trending",
    "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=400&q=80",
    "rating": 4.7,
    "reviews": 704,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 26
  },
  {
    "id": "28",
    "name": "Elite Travel Pillow 28",
    "description": "Premium quality Travel Pillow designed for modern lifestyles. High performance meets elegant design in this Elite series.",
    "price": 560,
    "originalPrice": 647,
    "category": "under-499",
    "image": "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=400&q=80",
    "rating": 4.3,
    "reviews": 78,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 4
  },
  {
    "id": "29",
    "name": "Pure Electric Shaver 29",
    "description": "Premium quality Electric Shaver designed for modern lifestyles. High performance meets elegant design in this Pure series.",
    "price": 2846,
    "originalPrice": 3673,
    "category": "problem-solving",
    "image": "https://images.unsplash.com/photo-1505740106531-4243f3831c78?auto=format&fit=crop&w=400&q=80",
    "rating": 4.4,
    "reviews": 401,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 7
  },
  {
    "id": "30",
    "name": "Smart Action Camera 30",
    "description": "Premium quality Action Camera designed for modern lifestyles. High performance meets elegant design in this Smart series.",
    "price": 20908,
    "originalPrice": 26953,
    "category": "premium",
    "image": "https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=400&q=80",
    "rating": 4.7,
    "reviews": 112,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 20
  },
  {
    "id": "31",
    "name": "Elite Drone 31",
    "description": "Premium quality Drone designed for modern lifestyles. High performance meets elegant design in this Elite series.",
    "price": 43883,
    "originalPrice": 58078,
    "category": "trending",
    "image": "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&q=80&w=400",
    "rating": 4.9,
    "reviews": 1193,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 31
  },
  {
    "id": "32",
    "name": "Elite Monitor 32",
    "description": "Premium quality Monitor designed for modern lifestyles. High performance meets elegant design in this Elite series.",
    "price": 16519,
    "originalPrice": 19364,
    "category": "trending",
    "image": "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&q=80&w=400",
    "rating": 4.7,
    "reviews": 1250,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 3
  },
  {
    "id": "33",
    "name": "Zen Office Chair 33",
    "description": "Premium quality Office Chair designed for modern lifestyles. High performance meets elegant design in this Zen series.",
    "price": 13425,
    "originalPrice": 18612,
    "category": "trending",
    "image": "https://images.unsplash.com/photo-1505797149-43b0069ec26b?auto=format&fit=crop&q=80&w=400",
    "rating": 4,
    "reviews": 265,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 35
  },
  {
    "id": "34",
    "name": "Titan Standing Desk 34",
    "description": "Premium quality Standing Desk designed for modern lifestyles. High performance meets elegant design in this Titan series.",
    "price": 20103,
    "originalPrice": 23172,
    "category": "premium",
    "image": "https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=400&q=80",
    "rating": 4.5,
    "reviews": 236,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 8
  },
  {
    "id": "35",
    "name": "Neo Coffee Beans 35",
    "description": "Premium quality Coffee Beans designed for modern lifestyles. High performance meets elegant design in this Neo series.",
    "price": 464,
    "originalPrice": 568,
    "category": "under-499",
    "image": "https://images.unsplash.com/photo-1491553895911-0055eca6402d?auto=format&fit=crop&w=400&q=80",
    "rating": 4.7,
    "reviews": 1859,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 30
  },
  {
    "id": "36",
    "name": "Prime Electric Kettle 36",
    "description": "Premium quality Electric Kettle designed for modern lifestyles. High performance meets elegant design in this Prime series.",
    "price": 1314,
    "originalPrice": 1680,
    "category": "problem-solving",
    "image": "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=400&q=80",
    "rating": 4.5,
    "reviews": 22,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 21
  },
  {
    "id": "37",
    "name": "Neo Air Fryer 37",
    "description": "Premium quality Air Fryer designed for modern lifestyles. High performance meets elegant design in this Neo series.",
    "price": 8511,
    "originalPrice": 10521,
    "category": "premium",
    "image": "https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=400&q=80",
    "rating": 4.1,
    "reviews": 1805,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 6
  },
  {
    "id": "38",
    "name": "Neo Rice Cooker 38",
    "description": "Premium quality Rice Cooker designed for modern lifestyles. High performance meets elegant design in this Neo series.",
    "price": 3649,
    "originalPrice": 4991,
    "category": "problem-solving",
    "image": "https://images.unsplash.com/photo-1581235720704-06d3acfcb36f?auto=format&fit=crop&w=400&q=80",
    "rating": 4.1,
    "reviews": 1083,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 37
  },
  {
    "id": "39",
    "name": "Swift Yoga Block 39",
    "description": "Premium quality Yoga Block designed for modern lifestyles. High performance meets elegant design in this Swift series.",
    "price": 246,
    "originalPrice": 314,
    "category": "under-499",
    "image": "https://images.unsplash.com/photo-1564466809058-bf4114d55352?auto=format&fit=crop&w=400&q=80",
    "rating": 4.4,
    "reviews": 563,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 8
  },
  {
    "id": "40",
    "name": "Pro Foam Roller 40",
    "description": "Premium quality Foam Roller designed for modern lifestyles. High performance meets elegant design in this Pro series.",
    "price": 712,
    "originalPrice": 951,
    "category": "problem-solving",
    "image": "https://images.unsplash.com/photo-1593640408182-31c70c8268f5?auto=format&fit=crop&w=400&q=80",
    "rating": 4.4,
    "reviews": 1495,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 9
  },
  {
    "id": "41",
    "name": "Zen Massage Gun 41",
    "description": "Premium quality Massage Gun designed for modern lifestyles. High performance meets elegant design in this Zen series.",
    "price": 5544,
    "originalPrice": 6893,
    "category": "trending",
    "image": "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&q=80&w=400",
    "rating": 4.9,
    "reviews": 1028,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 40
  },
  {
    "id": "42",
    "name": "Smart Electric Toothbrush 42",
    "description": "Premium quality Electric Toothbrush designed for modern lifestyles. High performance meets elegant design in this Smart series.",
    "price": 2097,
    "originalPrice": 2617,
    "category": "problem-solving",
    "image": "https://images.unsplash.com/photo-1507646227500-4d389b0012be?auto=format&fit=crop&w=400&q=80",
    "rating": 4.8,
    "reviews": 379,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 22
  },
  {
    "id": "43",
    "name": "Nova Hair Dryer 43",
    "description": "Premium quality Hair Dryer designed for modern lifestyles. High performance meets elegant design in this Nova series.",
    "price": 1365,
    "originalPrice": 1598,
    "category": "trending",
    "image": "https://images.unsplash.com/photo-1522338242992-e1a54906a8da?auto=format&fit=crop&q=80&w=400",
    "rating": 4.3,
    "reviews": 1628,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 38
  },
  {
    "id": "44",
    "name": "Hyper Straightener 44",
    "description": "Premium quality Straightener designed for modern lifestyles. High performance meets elegant design in this Hyper series.",
    "price": 2741,
    "originalPrice": 3808,
    "category": "trending",
    "image": "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?auto=format&fit=crop&w=400&q=80",
    "rating": 4.7,
    "reviews": 1451,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 12
  },
  {
    "id": "45",
    "name": "Executive Shaving Kit",
    "description": "A complete grooming kit for the modern man. Includes a precision trimmer, beard oil, and a premium travel bag.",
    "price": 447,
    "originalPrice": 532,
    "category": "under-499",
    "image": "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?auto=format&fit=crop&q=80&w=400",
    "rating": 4.3,
    "reviews": 1973,
    "benefits": [
      "Precision Trimmer",
      "Natural Beard Oil",
      "Travel Case Included"
    ],
    "stock": 29
  },
  {
    "id": "46",
    "name": "Nova Perfume 46",
    "description": "Premium quality Perfume designed for modern lifestyles. High performance meets elegant design in this Nova series.",
    "price": 4128,
    "originalPrice": 5111,
    "category": "trending",
    "image": "https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&q=80&w=400",
    "rating": 4,
    "reviews": 1977,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 9
  },
  {
    "id": "47",
    "name": "Modern Skincare Set 47",
    "description": "Premium quality Skincare Set designed for modern lifestyles. High performance meets elegant design in this Modern series.",
    "price": 1256,
    "originalPrice": 1523,
    "category": "trending",
    "image": "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&q=80&w=400",
    "rating": 4.3,
    "reviews": 1240,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 35
  },
  {
    "id": "48",
    "name": "Smart Sunscreen 48",
    "description": "Premium quality Sunscreen designed for modern lifestyles. High performance meets elegant design in this Smart series.",
    "price": 307,
    "originalPrice": 412,
    "category": "under-499",
    "image": "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?auto=format&fit=crop&w=400&q=80",
    "rating": 4.6,
    "reviews": 1167,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 42
  },
  {
    "id": "49",
    "name": "Prime Lip Balm 49",
    "description": "Premium quality Lip Balm designed for modern lifestyles. High performance meets elegant design in this Prime series.",
    "price": 156,
    "originalPrice": 185,
    "category": "under-499",
    "image": "https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&w=400&q=80",
    "rating": 4.7,
    "reviews": 1091,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 43
  },
  {
    "id": "50",
    "name": "Prime Shampoo 50",
    "description": "Premium quality Shampoo designed for modern lifestyles. High performance meets elegant design in this Prime series.",
    "price": 201,
    "originalPrice": 242,
    "category": "trending",
    "image": "https://images.unsplash.com/photo-1595341888016-a392ef81b7de?auto=format&fit=crop&w=400&q=80",
    "rating": 4.9,
    "reviews": 628,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 10
  },
  {
    "id": "51",
    "name": "Prime Conditioner 51",
    "description": "Premium quality Conditioner designed for modern lifestyles. High performance meets elegant design in this Prime series.",
    "price": 277,
    "originalPrice": 362,
    "category": "under-499",
    "image": "https://images.unsplash.com/photo-1605810230434-7631ac76ec81?auto=format&fit=crop&w=400&q=80",
    "rating": 4.9,
    "reviews": 566,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 13
  },
  {
    "id": "52",
    "name": "Prime Body Wash 52",
    "description": "Premium quality Body Wash designed for modern lifestyles. High performance meets elegant design in this Prime series.",
    "price": 230,
    "originalPrice": 297,
    "category": "under-499",
    "image": "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=400&q=80",
    "rating": 4.4,
    "reviews": 818,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 34
  },
  {
    "id": "53",
    "name": "Elite Face Wash 53",
    "description": "Premium quality Face Wash designed for modern lifestyles. High performance meets elegant design in this Elite series.",
    "price": 195,
    "originalPrice": 228,
    "category": "under-499",
    "image": "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=400&q=80",
    "rating": 4.3,
    "reviews": 303,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 6
  },
  {
    "id": "54",
    "name": "Classic Towel Set 54",
    "description": "Premium quality Towel Set designed for modern lifestyles. High performance meets elegant design in this Classic series.",
    "price": 889,
    "originalPrice": 1126,
    "category": "trending",
    "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=400&q=80",
    "rating": 4.9,
    "reviews": 448,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 37
  },
  {
    "id": "55",
    "name": "Modern Bed Sheets 55",
    "description": "Premium quality Bed Sheets designed for modern lifestyles. High performance meets elegant design in this Modern series.",
    "price": 1509,
    "originalPrice": 1697,
    "category": "trending",
    "image": "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=400&q=80",
    "rating": 4.5,
    "reviews": 1789,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 31
  },
  {
    "id": "56",
    "name": "Prime Pillow Case 56",
    "description": "Premium quality Pillow Case designed for modern lifestyles. High performance meets elegant design in this Prime series.",
    "price": 294,
    "originalPrice": 355,
    "category": "under-499",
    "image": "https://images.unsplash.com/photo-1505740106531-4243f3831c78?auto=format&fit=crop&w=400&q=80",
    "rating": 4,
    "reviews": 894,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 32
  },
  {
    "id": "57",
    "name": "Swift Curtains 57",
    "description": "Premium quality Curtains designed for modern lifestyles. High performance meets elegant design in this Swift series.",
    "price": 2151,
    "originalPrice": 2373,
    "category": "trending",
    "image": "https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=400&q=80",
    "rating": 4.9,
    "reviews": 1091,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 48
  },
  {
    "id": "58",
    "name": "Nova Rug 58",
    "description": "Premium quality Rug designed for modern lifestyles. High performance meets elegant design in this Nova series.",
    "price": 4979,
    "originalPrice": 5844,
    "category": "trending",
    "image": "https://images.unsplash.com/photo-1516251193007-45ef944ab0c6?auto=format&fit=crop&q=80&w=400",
    "rating": 4.8,
    "reviews": 1084,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 37
  },
  {
    "id": "59",
    "name": "Ultra Sofa Cover 59",
    "description": "Premium quality Sofa Cover designed for modern lifestyles. High performance meets elegant design in this Ultra series.",
    "price": 1094,
    "originalPrice": 1349,
    "category": "problem-solving",
    "image": "https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=400&q=80",
    "rating": 4.5,
    "reviews": 1520,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 50
  },
  {
    "id": "60",
    "name": "Ultra Wall Art 60",
    "description": "Premium quality Wall Art designed for modern lifestyles. High performance meets elegant design in this Ultra series.",
    "price": 935,
    "originalPrice": 1155,
    "category": "trending",
    "image": "https://images.unsplash.com/photo-1549490349-8643362247b5?auto=format&fit=crop&q=80&w=400",
    "rating": 4.5,
    "reviews": 1707,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 21
  },
  {
    "id": "61",
    "name": "Hyper Clock 61",
    "description": "Premium quality Clock designed for modern lifestyles. High performance meets elegant design in this Hyper series.",
    "price": 326,
    "originalPrice": 428,
    "category": "under-499",
    "image": "https://images.unsplash.com/photo-1491553895911-0055eca6402d?auto=format&fit=crop&w=400&q=80",
    "rating": 4.7,
    "reviews": 1497,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 10
  },
  {
    "id": "62",
    "name": "Modern Plant Pot 62",
    "description": "Premium quality Plant Pot designed for modern lifestyles. High performance meets elegant design in this Modern series.",
    "price": 230,
    "originalPrice": 264,
    "category": "under-499",
    "image": "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=400&q=80",
    "rating": 4.7,
    "reviews": 1746,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 47
  },
  {
    "id": "63",
    "name": "Prime Watering Can 63",
    "description": "Premium quality Watering Can designed for modern lifestyles. High performance meets elegant design in this Prime series.",
    "price": 553,
    "originalPrice": 631,
    "category": "problem-solving",
    "image": "https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=400&q=80",
    "rating": 4.7,
    "reviews": 1660,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 33
  },
  {
    "id": "64",
    "name": "Smart Garden Tools 64",
    "description": "Premium quality Garden Tools designed for modern lifestyles. High performance meets elegant design in this Smart series.",
    "price": 1234,
    "originalPrice": 1719,
    "category": "problem-solving",
    "image": "https://images.unsplash.com/photo-1581235720704-06d3acfcb36f?auto=format&fit=crop&w=400&q=80",
    "rating": 4.5,
    "reviews": 382,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 12
  },
  {
    "id": "65",
    "name": "Swift Umbrella 65",
    "description": "Premium quality Umbrella designed for modern lifestyles. High performance meets elegant design in this Swift series.",
    "price": 490,
    "originalPrice": 638,
    "category": "under-499",
    "image": "https://images.unsplash.com/photo-1564466809058-bf4114d55352?auto=format&fit=crop&w=400&q=80",
    "rating": 4.5,
    "reviews": 1828,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 16
  },
  {
    "id": "66",
    "name": "Zen Raincoat 66",
    "description": "Premium quality Raincoat designed for modern lifestyles. High performance meets elegant design in this Zen series.",
    "price": 1160,
    "originalPrice": 1469,
    "category": "trending",
    "image": "https://images.unsplash.com/photo-1593640408182-31c70c8268f5?auto=format&fit=crop&w=400&q=80",
    "rating": 4.4,
    "reviews": 1772,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 31
  },
  {
    "id": "67",
    "name": "Aero Winter Jacket 67",
    "description": "Premium quality Winter Jacket designed for modern lifestyles. High performance meets elegant design in this Aero series.",
    "price": 4073,
    "originalPrice": 5543,
    "category": "premium",
    "image": "https://images.unsplash.com/photo-1507646227500-4d389b0012be?auto=format&fit=crop&w=400&q=80",
    "rating": 4.9,
    "reviews": 1144,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 7
  },
  {
    "id": "68",
    "name": "Zen Sweater 68",
    "description": "Premium quality Sweater designed for modern lifestyles. High performance meets elegant design in this Zen series.",
    "price": 1475,
    "originalPrice": 1924,
    "category": "trending",
    "image": "https://images.unsplash.com/photo-1620987278429-ab178d6ce542?auto=format&fit=crop&w=400&q=80",
    "rating": 4.8,
    "reviews": 416,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 14
  },
  {
    "id": "69",
    "name": "Neo T-Shirt 69",
    "description": "Premium quality T-Shirt designed for modern lifestyles. High performance meets elegant design in this Neo series.",
    "price": 412,
    "originalPrice": 496,
    "category": "under-499",
    "image": "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?auto=format&fit=crop&w=400&q=80",
    "rating": 4.2,
    "reviews": 1826,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 33
  },
  {
    "id": "70",
    "name": "Nova Jeans 70",
    "description": "Premium quality Jeans designed for modern lifestyles. High performance meets elegant design in this Nova series.",
    "price": 1638,
    "originalPrice": 2163,
    "category": "trending",
    "image": "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&q=80&w=400",
    "rating": 4.8,
    "reviews": 1194,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 8
  },
  {
    "id": "71",
    "name": "Prime Socks 71",
    "description": "Premium quality Socks designed for modern lifestyles. High performance meets elegant design in this Prime series.",
    "price": 177,
    "originalPrice": 216,
    "category": "under-499",
    "image": "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?auto=format&fit=crop&w=400&q=80",
    "rating": 4.7,
    "reviews": 1971,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 18
  },
  {
    "id": "72",
    "name": "Neo Sneakers 72",
    "description": "Premium quality Sneakers designed for modern lifestyles. High performance meets elegant design in this Neo series.",
    "price": 3330,
    "originalPrice": 4523,
    "category": "trending",
    "image": "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&q=80&w=400",
    "rating": 4.6,
    "reviews": 1271,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 41
  },
  {
    "id": "73",
    "name": "Smart Running Shoes 73",
    "description": "Premium quality Running Shoes designed for modern lifestyles. High performance meets elegant design in this Smart series.",
    "price": 2806,
    "originalPrice": 3426,
    "category": "trending",
    "image": "https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&w=400&q=80",
    "rating": 4.6,
    "reviews": 239,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 4
  },
  {
    "id": "74",
    "name": "Swift Sandals 74",
    "description": "Premium quality Sandals designed for modern lifestyles. High performance meets elegant design in this Swift series.",
    "price": 511,
    "originalPrice": 686,
    "category": "under-499",
    "image": "https://images.unsplash.com/photo-1595341888016-a392ef81b7de?auto=format&fit=crop&w=400&q=80",
    "rating": 4.3,
    "reviews": 417,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 23
  },
  {
    "id": "75",
    "name": "Titan Flip Flops 75",
    "description": "Premium quality Flip Flops designed for modern lifestyles. High performance meets elegant design in this Titan series.",
    "price": 283,
    "originalPrice": 317,
    "category": "under-499",
    "image": "https://images.unsplash.com/photo-1605810230434-7631ac76ec81?auto=format&fit=crop&w=400&q=80",
    "rating": 4.5,
    "reviews": 332,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 18
  },
  {
    "id": "76",
    "name": "Neo Belt 76",
    "description": "Premium quality Belt designed for modern lifestyles. High performance meets elegant design in this Neo series.",
    "price": 390,
    "originalPrice": 444,
    "category": "under-499",
    "image": "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=400&q=80",
    "rating": 4.5,
    "reviews": 88,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 27
  },
  {
    "id": "77",
    "name": "Classic Tie 77",
    "description": "Premium quality Tie designed for modern lifestyles. High performance meets elegant design in this Classic series.",
    "price": 329,
    "originalPrice": 449,
    "category": "under-499",
    "image": "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=400&q=80",
    "rating": 4,
    "reviews": 1913,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 4
  },
  {
    "id": "78",
    "name": "Pro Scarf 78",
    "description": "Premium quality Scarf designed for modern lifestyles. High performance meets elegant design in this Pro series.",
    "price": 343,
    "originalPrice": 444,
    "category": "under-499",
    "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=400&q=80",
    "rating": 4.5,
    "reviews": 1300,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 14
  },
  {
    "id": "79",
    "name": "Swift Gloves 79",
    "description": "Premium quality Gloves designed for modern lifestyles. High performance meets elegant design in this Swift series.",
    "price": 223,
    "originalPrice": 264,
    "category": "under-499",
    "image": "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=400&q=80",
    "rating": 4.7,
    "reviews": 1190,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 3
  },
  {
    "id": "80",
    "name": "Zen Hat 80",
    "description": "Premium quality Hat designed for modern lifestyles. High performance meets elegant design in this Zen series.",
    "price": 474,
    "originalPrice": 622,
    "category": "trending",
    "image": "https://images.unsplash.com/photo-1533055640609-24b498dfd74c?auto=format&fit=crop&q=80&w=400",
    "rating": 4.4,
    "reviews": 445,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 24
  },
  {
    "id": "81",
    "name": "Ultra Cap 81",
    "description": "Premium quality Cap designed for modern lifestyles. High performance meets elegant design in this Ultra series.",
    "price": 282,
    "originalPrice": 354,
    "category": "under-499",
    "image": "https://images.unsplash.com/photo-1505740106531-4243f3831c78?auto=format&fit=crop&w=400&q=80",
    "rating": 4.9,
    "reviews": 1913,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 2
  },
  {
    "id": "82",
    "name": "Zen Beanie 82",
    "description": "Premium quality Beanie designed for modern lifestyles. High performance meets elegant design in this Zen series.",
    "price": 261,
    "originalPrice": 351,
    "category": "under-499",
    "image": "https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=400&q=80",
    "rating": 4.7,
    "reviews": 1689,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 8
  },
  {
    "id": "83",
    "name": "Ultra Notebook 83",
    "description": "Premium quality Notebook designed for modern lifestyles. High performance meets elegant design in this Ultra series.",
    "price": 179,
    "originalPrice": 201,
    "category": "under-499",
    "image": "https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=400&q=80",
    "rating": 4.5,
    "reviews": 496,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 33
  },
  {
    "id": "84",
    "name": "Titan Pen Set 84",
    "description": "Premium quality Pen Set designed for modern lifestyles. High performance meets elegant design in this Titan series.",
    "price": 235,
    "originalPrice": 279,
    "category": "under-499",
    "image": "https://images.unsplash.com/photo-1491553895911-0055eca6402d?auto=format&fit=crop&w=400&q=80",
    "rating": 4.4,
    "reviews": 789,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 18
  },
  {
    "id": "85",
    "name": "Smart Desk Organizer 85",
    "description": "Premium quality Desk Organizer designed for modern lifestyles. High performance meets elegant design in this Smart series.",
    "price": 511,
    "originalPrice": 651,
    "category": "problem-solving",
    "image": "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=400&q=80",
    "rating": 4.9,
    "reviews": 1906,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 37
  },
  {
    "id": "86",
    "name": "Smart File Folder 86",
    "description": "Premium quality File Folder designed for modern lifestyles. High performance meets elegant design in this Smart series.",
    "price": 94,
    "originalPrice": 104,
    "category": "under-499",
    "image": "https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=400&q=80",
    "rating": 4.5,
    "reviews": 769,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 26
  },
  {
    "id": "87",
    "name": "Zen Stapler 87",
    "description": "Premium quality Stapler designed for modern lifestyles. High performance meets elegant design in this Zen series.",
    "price": 150,
    "originalPrice": 206,
    "category": "under-499",
    "image": "https://images.unsplash.com/photo-1581235720704-06d3acfcb36f?auto=format&fit=crop&w=400&q=80",
    "rating": 4.6,
    "reviews": 388,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 31
  },
  {
    "id": "88",
    "name": "Nova Calculator 88",
    "description": "Premium quality Calculator designed for modern lifestyles. High performance meets elegant design in this Nova series.",
    "price": 334,
    "originalPrice": 438,
    "category": "under-499",
    "image": "https://images.unsplash.com/photo-1564466809058-bf4114d55352?auto=format&fit=crop&w=400&q=80",
    "rating": 4,
    "reviews": 18,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 13
  },
  {
    "id": "89",
    "name": "Smart Flashlight 89",
    "description": "Premium quality Flashlight designed for modern lifestyles. High performance meets elegant design in this Smart series.",
    "price": 513,
    "originalPrice": 632,
    "category": "problem-solving",
    "image": "https://images.unsplash.com/photo-1593640408182-31c70c8268f5?auto=format&fit=crop&w=400&q=80",
    "rating": 4.6,
    "reviews": 1066,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 24
  },
  {
    "id": "90",
    "name": "Swift Tool Kit 90",
    "description": "Premium quality Tool Kit designed for modern lifestyles. High performance meets elegant design in this Swift series.",
    "price": 3716,
    "originalPrice": 4892,
    "category": "trending",
    "image": "https://images.unsplash.com/photo-1530124560072-aee7062149b6?auto=format&fit=crop&q=80&w=400",
    "rating": 4.8,
    "reviews": 1277,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 47
  },
  {
    "id": "91",
    "name": "Neo Measuring Tape 91",
    "description": "Premium quality Measuring Tape designed for modern lifestyles. High performance meets elegant design in this Neo series.",
    "price": 120,
    "originalPrice": 147,
    "category": "under-499",
    "image": "https://images.unsplash.com/photo-1507646227500-4d389b0012be?auto=format&fit=crop&w=400&q=80",
    "rating": 4.4,
    "reviews": 1278,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 46
  },
  {
    "id": "92",
    "name": "Titan Hammer 92",
    "description": "Premium quality Hammer designed for modern lifestyles. High performance meets elegant design in this Titan series.",
    "price": 276,
    "originalPrice": 359,
    "category": "under-499",
    "image": "https://images.unsplash.com/photo-1620987278429-ab178d6ce542?auto=format&fit=crop&w=400&q=80",
    "rating": 4.3,
    "reviews": 980,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 34
  },
  {
    "id": "93",
    "name": "Zen Screwdriver Set 93",
    "description": "Premium quality Screwdriver Set designed for modern lifestyles. High performance meets elegant design in this Zen series.",
    "price": 499,
    "originalPrice": 575,
    "category": "under-499",
    "image": "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?auto=format&fit=crop&w=400&q=80",
    "rating": 4.1,
    "reviews": 256,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 20
  },
  {
    "id": "94",
    "name": "Nova Wrench 94",
    "description": "Premium quality Wrench designed for modern lifestyles. High performance meets elegant design in this Nova series.",
    "price": 440,
    "originalPrice": 487,
    "category": "under-499",
    "image": "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?auto=format&fit=crop&w=400&q=80",
    "rating": 4.8,
    "reviews": 223,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 22
  },
  {
    "id": "95",
    "name": "Nova Pliers 95",
    "description": "Premium quality Pliers designed for modern lifestyles. High performance meets elegant design in this Nova series.",
    "price": 343,
    "originalPrice": 469,
    "category": "under-499",
    "image": "https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&w=400&q=80",
    "rating": 4.7,
    "reviews": 705,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 32
  },
  {
    "id": "96",
    "name": "Ultra Duct Tape 96",
    "description": "Premium quality Duct Tape designed for modern lifestyles. High performance meets elegant design in this Ultra series.",
    "price": 119,
    "originalPrice": 152,
    "category": "under-499",
    "image": "https://images.unsplash.com/photo-1595341888016-a392ef81b7de?auto=format&fit=crop&w=400&q=80",
    "rating": 4.6,
    "reviews": 872,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 31
  },
  {
    "id": "97",
    "name": "Elite Glue Gun 97",
    "description": "Premium quality Glue Gun designed for modern lifestyles. High performance meets elegant design in this Elite series.",
    "price": 660,
    "originalPrice": 766,
    "category": "problem-solving",
    "image": "https://images.unsplash.com/photo-1605810230434-7631ac76ec81?auto=format&fit=crop&w=400&q=80",
    "rating": 4,
    "reviews": 1399,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 27
  },
  {
    "id": "98",
    "name": "Classic Batteries 98",
    "description": "Premium quality Batteries designed for modern lifestyles. High performance meets elegant design in this Classic series.",
    "price": 226,
    "originalPrice": 276,
    "category": "under-499",
    "image": "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=400&q=80",
    "rating": 4.1,
    "reviews": 117,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 48
  },
  {
    "id": "99",
    "name": "Titan Light Bulbs 99",
    "description": "Premium quality Light Bulbs designed for modern lifestyles. High performance meets elegant design in this Titan series.",
    "price": 132,
    "originalPrice": 146,
    "category": "under-499",
    "image": "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=400&q=80",
    "rating": 4.3,
    "reviews": 1294,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 4
  },
  {
    "id": "100",
    "name": "Pro Backpack 100",
    "description": "Premium quality Backpack designed for modern lifestyles. High performance meets elegant design in this Pro series.",
    "price": 1308,
    "originalPrice": 1492,
    "category": "trending",
    "image": "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&q=80&w=400",
    "rating": 4.2,
    "reviews": 794,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 15
  },
  {
    "id": "101",
    "name": "Nova Messenger Bag 101",
    "description": "Premium quality Messenger Bag designed for modern lifestyles. High performance meets elegant design in this Nova series.",
    "price": 1632,
    "originalPrice": 1857,
    "category": "trending",
    "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=400&q=80",
    "rating": 4.4,
    "reviews": 1497,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 7
  },
  {
    "id": "102",
    "name": "Hyper Handbag 102",
    "description": "Premium quality Handbag designed for modern lifestyles. High performance meets elegant design in this Hyper series.",
    "price": 2057,
    "originalPrice": 2729,
    "category": "trending",
    "image": "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=400&q=80",
    "rating": 4.9,
    "reviews": 910,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 27
  },
  {
    "id": "103",
    "name": "Pro Duffel Bag 103",
    "description": "Premium quality Duffel Bag designed for modern lifestyles. High performance meets elegant design in this Pro series.",
    "price": 2139,
    "originalPrice": 2618,
    "category": "trending",
    "image": "https://images.unsplash.com/photo-1505740106531-4243f3831c78?auto=format&fit=crop&w=400&q=80",
    "rating": 4.2,
    "reviews": 1455,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 20
  },
  {
    "id": "104",
    "name": "Smart Smart Watch 104",
    "description": "Premium quality Smart Watch designed for modern lifestyles. High performance meets elegant design in this Smart series.",
    "price": 5629,
    "originalPrice": 6299,
    "category": "premium",
    "image": "https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=400&q=80",
    "rating": 4.1,
    "reviews": 1181,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 9
  },
  {
    "id": "105",
    "name": "Ultra Analog Watch 105",
    "description": "Premium quality Analog Watch designed for modern lifestyles. High performance meets elegant design in this Ultra series.",
    "price": 4648,
    "originalPrice": 6222,
    "category": "premium",
    "image": "https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=400&q=80",
    "rating": 4.1,
    "reviews": 1516,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 13
  },
  {
    "id": "106",
    "name": "Titan Wireless Earbuds 106",
    "description": "Premium quality Wireless Earbuds designed for modern lifestyles. High performance meets elegant design in this Titan series.",
    "price": 1342,
    "originalPrice": 1733,
    "category": "trending",
    "image": "https://images.unsplash.com/photo-1491553895911-0055eca6402d?auto=format&fit=crop&w=400&q=80",
    "rating": 4.8,
    "reviews": 1500,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 40
  },
  {
    "id": "107",
    "name": "Nova Headphones 107",
    "description": "Premium quality Headphones designed for modern lifestyles. High performance meets elegant design in this Nova series.",
    "price": 2974,
    "originalPrice": 3655,
    "category": "trending",
    "image": "https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&q=80&w=400",
    "rating": 4.9,
    "reviews": 27,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 32
  },
  {
    "id": "108",
    "name": "Aero LED Desk Lamp 108",
    "description": "Premium quality LED Desk Lamp designed for modern lifestyles. High performance meets elegant design in this Aero series.",
    "price": 899,
    "originalPrice": 1071,
    "category": "problem-solving",
    "image": "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=400&q=80",
    "rating": 4.9,
    "reviews": 184,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 14
  },
  {
    "id": "109",
    "name": "Modern Portable Charger 109",
    "description": "Premium quality Portable Charger designed for modern lifestyles. High performance meets elegant design in this Modern series.",
    "price": 1011,
    "originalPrice": 1399,
    "category": "problem-solving",
    "image": "https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=400&q=80",
    "rating": 4.7,
    "reviews": 1788,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 46
  },
  {
    "id": "110",
    "name": "Nova Yoga Mat 110",
    "description": "Premium quality Yoga Mat designed for modern lifestyles. High performance meets elegant design in this Nova series.",
    "price": 523,
    "originalPrice": 667,
    "category": "under-499",
    "image": "https://images.unsplash.com/photo-1581235720704-06d3acfcb36f?auto=format&fit=crop&w=400&q=80",
    "rating": 4.3,
    "reviews": 505,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 47
  },
  {
    "id": "111",
    "name": "Prime Water Bottle 111",
    "description": "Premium quality Water Bottle designed for modern lifestyles. High performance meets elegant design in this Prime series.",
    "price": 401,
    "originalPrice": 520,
    "category": "under-499",
    "image": "https://images.unsplash.com/photo-1564466809058-bf4114d55352?auto=format&fit=crop&w=400&q=80",
    "rating": 4.3,
    "reviews": 1425,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 28
  },
  {
    "id": "112",
    "name": "Zen Gaming Mouse 112",
    "description": "Premium quality Gaming Mouse designed for modern lifestyles. High performance meets elegant design in this Zen series.",
    "price": 3273,
    "originalPrice": 4471,
    "category": "premium",
    "image": "https://images.unsplash.com/photo-1593640408182-31c70c8268f5?auto=format&fit=crop&w=400&q=80",
    "rating": 5,
    "reviews": 1541,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 8
  },
  {
    "id": "113",
    "name": "Zen Mechanical Keyboard 113",
    "description": "Premium quality Mechanical Keyboard designed for modern lifestyles. High performance meets elegant design in this Zen series.",
    "price": 3974,
    "originalPrice": 5149,
    "category": "premium",
    "image": "https://images.unsplash.com/photo-1507646227500-4d389b0012be?auto=format&fit=crop&w=400&q=80",
    "rating": 4.6,
    "reviews": 1553,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 20
  },
  {
    "id": "114",
    "name": "Neo Smartphone 114",
    "description": "Premium quality Smartphone designed for modern lifestyles. High performance meets elegant design in this Neo series.",
    "price": 44169,
    "originalPrice": 56755,
    "category": "premium",
    "image": "https://images.unsplash.com/photo-1620987278429-ab178d6ce542?auto=format&fit=crop&w=400&q=80",
    "rating": 4.1,
    "reviews": 1068,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 34
  },
  {
    "id": "115",
    "name": "Nova Laptop 115",
    "description": "Premium quality Laptop designed for modern lifestyles. High performance meets elegant design in this Nova series.",
    "price": 62614,
    "originalPrice": 87360,
    "category": "premium",
    "image": "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?auto=format&fit=crop&w=400&q=80",
    "rating": 4.1,
    "reviews": 1373,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 31
  },
  {
    "id": "116",
    "name": "Hyper Hand Gripper 116",
    "description": "Premium quality Hand Gripper designed for modern lifestyles. High performance meets elegant design in this Hyper series.",
    "price": 272,
    "originalPrice": 327,
    "category": "under-499",
    "image": "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?auto=format&fit=crop&w=400&q=80",
    "rating": 4.5,
    "reviews": 1976,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 6
  },
  {
    "id": "117",
    "name": "Elite Resistance Band 117",
    "description": "Premium quality Resistance Band designed for modern lifestyles. High performance meets elegant design in this Elite series.",
    "price": 560,
    "originalPrice": 680,
    "category": "trending",
    "image": "https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&w=400&q=80",
    "rating": 4.8,
    "reviews": 151,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 4
  },
  {
    "id": "118",
    "name": "Prime Dumbbells 118",
    "description": "Premium quality Dumbbells designed for modern lifestyles. High performance meets elegant design in this Prime series.",
    "price": 2191,
    "originalPrice": 2417,
    "category": "trending",
    "image": "https://images.unsplash.com/photo-1595341888016-a392ef81b7de?auto=format&fit=crop&w=400&q=80",
    "rating": 4.4,
    "reviews": 1174,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 44
  },
  {
    "id": "119",
    "name": "Prime Sunglasses 119",
    "description": "Premium quality Sunglasses designed for modern lifestyles. High performance meets elegant design in this Prime series.",
    "price": 683,
    "originalPrice": 833,
    "category": "trending",
    "image": "https://images.unsplash.com/photo-1605810230434-7631ac76ec81?auto=format&fit=crop&w=400&q=80",
    "rating": 4.4,
    "reviews": 607,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 50
  },
  {
    "id": "120",
    "name": "Neo Wallet 120",
    "description": "Premium quality Wallet designed for modern lifestyles. High performance meets elegant design in this Neo series.",
    "price": 404,
    "originalPrice": 444,
    "category": "under-499",
    "image": "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=400&q=80",
    "rating": 4.3,
    "reviews": 1651,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 22
  },
  {
    "id": "121",
    "name": "Nova Phone Case 121",
    "description": "Premium quality Phone Case designed for modern lifestyles. High performance meets elegant design in this Nova series.",
    "price": 173,
    "originalPrice": 216,
    "category": "under-499",
    "image": "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=400&q=80",
    "rating": 4.5,
    "reviews": 434,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 8
  },
  {
    "id": "122",
    "name": "Smart Laptop Stand 122",
    "description": "Premium quality Laptop Stand designed for modern lifestyles. High performance meets elegant design in this Smart series.",
    "price": 1366,
    "originalPrice": 1695,
    "category": "problem-solving",
    "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=400&q=80",
    "rating": 4,
    "reviews": 1116,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 10
  },
  {
    "id": "123",
    "name": "Pro Bluetooth Speaker 123",
    "description": "Premium quality Bluetooth Speaker designed for modern lifestyles. High performance meets elegant design in this Pro series.",
    "price": 2757,
    "originalPrice": 3760,
    "category": "trending",
    "image": "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=400&q=80",
    "rating": 4.9,
    "reviews": 1829,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 37
  },
  {
    "id": "124",
    "name": "Prime Coffee Maker 124",
    "description": "Premium quality Coffee Maker designed for modern lifestyles. High performance meets elegant design in this Prime series.",
    "price": 5370,
    "originalPrice": 6146,
    "category": "premium",
    "image": "https://images.unsplash.com/photo-1505740106531-4243f3831c78?auto=format&fit=crop&w=400&q=80",
    "rating": 4.9,
    "reviews": 489,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 26
  },
  {
    "id": "125",
    "name": "Swift Air Purifier 125",
    "description": "Premium quality Air Purifier designed for modern lifestyles. High performance meets elegant design in this Swift series.",
    "price": 10798,
    "originalPrice": 13153,
    "category": "premium",
    "image": "https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=400&q=80",
    "rating": 4.5,
    "reviews": 1095,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 43
  },
  {
    "id": "126",
    "name": "Titan Humidifier 126",
    "description": "Premium quality Humidifier designed for modern lifestyles. High performance meets elegant design in this Titan series.",
    "price": 2053,
    "originalPrice": 2558,
    "category": "problem-solving",
    "image": "https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=400&q=80",
    "rating": 4.1,
    "reviews": 1679,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 16
  },
  {
    "id": "127",
    "name": "Neo Fitness Tracker 127",
    "description": "Premium quality Fitness Tracker designed for modern lifestyles. High performance meets elegant design in this Neo series.",
    "price": 3053,
    "originalPrice": 3483,
    "category": "trending",
    "image": "https://images.unsplash.com/photo-1491553895911-0055eca6402d?auto=format&fit=crop&w=400&q=80",
    "rating": 4.7,
    "reviews": 366,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 13
  },
  {
    "id": "128",
    "name": "Classic Travel Pillow 128",
    "description": "Premium quality Travel Pillow designed for modern lifestyles. High performance meets elegant design in this Classic series.",
    "price": 570,
    "originalPrice": 713,
    "category": "under-499",
    "image": "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=400&q=80",
    "rating": 4.6,
    "reviews": 194,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 29
  },
  {
    "id": "129",
    "name": "Pro Electric Shaver 129",
    "description": "Premium quality Electric Shaver designed for modern lifestyles. High performance meets elegant design in this Pro series.",
    "price": 2443,
    "originalPrice": 3287,
    "category": "problem-solving",
    "image": "https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=400&q=80",
    "rating": 4.8,
    "reviews": 1141,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 1
  },
  {
    "id": "130",
    "name": "Hyper Action Camera 130",
    "description": "Premium quality Action Camera designed for modern lifestyles. High performance meets elegant design in this Hyper series.",
    "price": 25892,
    "originalPrice": 32178,
    "category": "premium",
    "image": "https://images.unsplash.com/photo-1581235720704-06d3acfcb36f?auto=format&fit=crop&w=400&q=80",
    "rating": 4.3,
    "reviews": 538,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 32
  },
  {
    "id": "131",
    "name": "Aero Drone 131",
    "description": "Premium quality Drone designed for modern lifestyles. High performance meets elegant design in this Aero series.",
    "price": 48766,
    "originalPrice": 66069,
    "category": "premium",
    "image": "https://images.unsplash.com/photo-1564466809058-bf4114d55352?auto=format&fit=crop&w=400&q=80",
    "rating": 4.3,
    "reviews": 1319,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 36
  },
  {
    "id": "132",
    "name": "Smart Monitor 132",
    "description": "Premium quality Monitor designed for modern lifestyles. High performance meets elegant design in this Smart series.",
    "price": 16782,
    "originalPrice": 19718,
    "category": "premium",
    "image": "https://images.unsplash.com/photo-1593640408182-31c70c8268f5?auto=format&fit=crop&w=400&q=80",
    "rating": 4.5,
    "reviews": 2,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 31
  },
  {
    "id": "133",
    "name": "Zen Office Chair 133",
    "description": "Premium quality Office Chair designed for modern lifestyles. High performance meets elegant design in this Zen series.",
    "price": 12378,
    "originalPrice": 15949,
    "category": "trending",
    "image": "https://images.unsplash.com/photo-1505843490538-5133c6c7d0e1?auto=format&fit=crop&q=80&w=400",
    "rating": 4.2,
    "reviews": 751,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 42
  },
  {
    "id": "134",
    "name": "Classic Standing Desk 134",
    "description": "Premium quality Standing Desk designed for modern lifestyles. High performance meets elegant design in this Classic series.",
    "price": 22995,
    "originalPrice": 30697,
    "category": "premium",
    "image": "https://images.unsplash.com/photo-1507646227500-4d389b0012be?auto=format&fit=crop&w=400&q=80",
    "rating": 4.3,
    "reviews": 1676,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 33
  },
  {
    "id": "135",
    "name": "Zen Coffee Beans 135",
    "description": "Premium quality Coffee Beans designed for modern lifestyles. High performance meets elegant design in this Zen series.",
    "price": 508,
    "originalPrice": 603,
    "category": "under-499",
    "image": "https://images.unsplash.com/photo-1620987278429-ab178d6ce542?auto=format&fit=crop&w=400&q=80",
    "rating": 4.5,
    "reviews": 1846,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 4
  },
  {
    "id": "136",
    "name": "Modern Electric Kettle 136",
    "description": "Premium quality Electric Kettle designed for modern lifestyles. High performance meets elegant design in this Modern series.",
    "price": 1139,
    "originalPrice": 1364,
    "category": "problem-solving",
    "image": "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?auto=format&fit=crop&w=400&q=80",
    "rating": 4.4,
    "reviews": 1304,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 5
  },
  {
    "id": "137",
    "name": "Smart Air Fryer 137",
    "description": "Premium quality Air Fryer designed for modern lifestyles. High performance meets elegant design in this Smart series.",
    "price": 7810,
    "originalPrice": 9701,
    "category": "premium",
    "image": "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?auto=format&fit=crop&w=400&q=80",
    "rating": 4.7,
    "reviews": 1451,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 28
  },
  {
    "id": "138",
    "name": "Smart Rice Cooker 138",
    "description": "Premium quality Rice Cooker designed for modern lifestyles. High performance meets elegant design in this Smart series.",
    "price": 4071,
    "originalPrice": 5388,
    "category": "problem-solving",
    "image": "https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&w=400&q=80",
    "rating": 4.6,
    "reviews": 365,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 46
  },
  {
    "id": "139",
    "name": "Prime Yoga Block 139",
    "description": "Premium quality Yoga Block designed for modern lifestyles. High performance meets elegant design in this Prime series.",
    "price": 330,
    "originalPrice": 439,
    "category": "under-499",
    "image": "https://images.unsplash.com/photo-1595341888016-a392ef81b7de?auto=format&fit=crop&w=400&q=80",
    "rating": 4.9,
    "reviews": 797,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 29
  },
  {
    "id": "140",
    "name": "Zen Foam Roller 140",
    "description": "Premium quality Foam Roller designed for modern lifestyles. High performance meets elegant design in this Zen series.",
    "price": 773,
    "originalPrice": 1043,
    "category": "problem-solving",
    "image": "https://images.unsplash.com/photo-1605810230434-7631ac76ec81?auto=format&fit=crop&w=400&q=80",
    "rating": 4.1,
    "reviews": 1774,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 28
  },
  {
    "id": "141",
    "name": "Elite Massage Gun 141",
    "description": "Premium quality Massage Gun designed for modern lifestyles. High performance meets elegant design in this Elite series.",
    "price": 5767,
    "originalPrice": 8027,
    "category": "premium",
    "image": "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=400&q=80",
    "rating": 4,
    "reviews": 620,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 41
  },
  {
    "id": "142",
    "name": "Smart Electric Toothbrush 142",
    "description": "Premium quality Electric Toothbrush designed for modern lifestyles. High performance meets elegant design in this Smart series.",
    "price": 1785,
    "originalPrice": 2044,
    "category": "problem-solving",
    "image": "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=400&q=80",
    "rating": 4.9,
    "reviews": 581,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 35
  },
  {
    "id": "143",
    "name": "Swift Hair Dryer 143",
    "description": "Premium quality Hair Dryer designed for modern lifestyles. High performance meets elegant design in this Swift series.",
    "price": 1649,
    "originalPrice": 2183,
    "category": "trending",
    "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=400&q=80",
    "rating": 4.9,
    "reviews": 1693,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 49
  },
  {
    "id": "144",
    "name": "Ultra Straightener 144",
    "description": "Premium quality Straightener designed for modern lifestyles. High performance meets elegant design in this Ultra series.",
    "price": 2434,
    "originalPrice": 3296,
    "category": "trending",
    "image": "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=400&q=80",
    "rating": 4.5,
    "reviews": 1690,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 48
  },
  {
    "id": "145",
    "name": "Nova Shaving Kit 145",
    "description": "Premium quality Shaving Kit designed for modern lifestyles. High performance meets elegant design in this Nova series.",
    "price": 414,
    "originalPrice": 467,
    "category": "under-499",
    "image": "https://images.unsplash.com/photo-1505740106531-4243f3831c78?auto=format&fit=crop&w=400&q=80",
    "rating": 4.8,
    "reviews": 1799,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 28
  },
  {
    "id": "146",
    "name": "Zen Perfume 146",
    "description": "Premium quality Perfume designed for modern lifestyles. High performance meets elegant design in this Zen series.",
    "price": 2996,
    "originalPrice": 3392,
    "category": "premium",
    "image": "https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=400&q=80",
    "rating": 4.8,
    "reviews": 1598,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 20
  },
  {
    "id": "147",
    "name": "Neo Skincare Set 147",
    "description": "Premium quality Skincare Set designed for modern lifestyles. High performance meets elegant design in this Neo series.",
    "price": 1241,
    "originalPrice": 1466,
    "category": "trending",
    "image": "https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=400&q=80",
    "rating": 4.3,
    "reviews": 1917,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 11
  },
  {
    "id": "148",
    "name": "Aero Sunscreen 148",
    "description": "Premium quality Sunscreen designed for modern lifestyles. High performance meets elegant design in this Aero series.",
    "price": 361,
    "originalPrice": 431,
    "category": "under-499",
    "image": "https://images.unsplash.com/photo-1491553895911-0055eca6402d?auto=format&fit=crop&w=400&q=80",
    "rating": 4.6,
    "reviews": 1994,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 40
  },
  {
    "id": "149",
    "name": "Pure Lip Balm 149",
    "description": "Premium quality Lip Balm designed for modern lifestyles. High performance meets elegant design in this Pure series.",
    "price": 137,
    "originalPrice": 179,
    "category": "under-499",
    "image": "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=400&q=80",
    "rating": 4.5,
    "reviews": 38,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 31
  },
  {
    "id": "150",
    "name": "Zen Shampoo 150",
    "description": "Premium quality Shampoo designed for modern lifestyles. High performance meets elegant design in this Zen series.",
    "price": 277,
    "originalPrice": 385,
    "category": "under-499",
    "image": "https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=400&q=80",
    "rating": 4.6,
    "reviews": 1519,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 5
  },
  {
    "id": "151",
    "name": "Zen Conditioner 151",
    "description": "Premium quality Conditioner designed for modern lifestyles. High performance meets elegant design in this Zen series.",
    "price": 242,
    "originalPrice": 309,
    "category": "under-499",
    "image": "https://images.unsplash.com/photo-1581235720704-06d3acfcb36f?auto=format&fit=crop&w=400&q=80",
    "rating": 4.4,
    "reviews": 46,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 28
  },
  {
    "id": "152",
    "name": "Neo Body Wash 152",
    "description": "Premium quality Body Wash designed for modern lifestyles. High performance meets elegant design in this Neo series.",
    "price": 181,
    "originalPrice": 216,
    "category": "under-499",
    "image": "https://images.unsplash.com/photo-1564466809058-bf4114d55352?auto=format&fit=crop&w=400&q=80",
    "rating": 4.2,
    "reviews": 1532,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 44
  },
  {
    "id": "153",
    "name": "Aero Face Wash 153",
    "description": "Premium quality Face Wash designed for modern lifestyles. High performance meets elegant design in this Aero series.",
    "price": 172,
    "originalPrice": 198,
    "category": "under-499",
    "image": "https://images.unsplash.com/photo-1593640408182-31c70c8268f5?auto=format&fit=crop&w=400&q=80",
    "rating": 4.8,
    "reviews": 1182,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 47
  },
  {
    "id": "154",
    "name": "Swift Towel Set 154",
    "description": "Premium quality Towel Set designed for modern lifestyles. High performance meets elegant design in this Swift series.",
    "price": 641,
    "originalPrice": 712,
    "category": "trending",
    "image": "https://images.unsplash.com/photo-1507646227500-4d389b0012be?auto=format&fit=crop&w=400&q=80",
    "rating": 4.6,
    "reviews": 1699,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 15
  },
  {
    "id": "155",
    "name": "Neo Bed Sheets 155",
    "description": "Premium quality Bed Sheets designed for modern lifestyles. High performance meets elegant design in this Neo series.",
    "price": 1786,
    "originalPrice": 2486,
    "category": "trending",
    "image": "https://images.unsplash.com/photo-1620987278429-ab178d6ce542?auto=format&fit=crop&w=400&q=80",
    "rating": 4.6,
    "reviews": 1482,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 33
  },
  {
    "id": "156",
    "name": "Titan Pillow Case 156",
    "description": "Premium quality Pillow Case designed for modern lifestyles. High performance meets elegant design in this Titan series.",
    "price": 354,
    "originalPrice": 493,
    "category": "under-499",
    "image": "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?auto=format&fit=crop&w=400&q=80",
    "rating": 4.3,
    "reviews": 1041,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 46
  },
  {
    "id": "157",
    "name": "Titan Curtains 157",
    "description": "Premium quality Curtains designed for modern lifestyles. High performance meets elegant design in this Titan series.",
    "price": 1753,
    "originalPrice": 2197,
    "category": "trending",
    "image": "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?auto=format&fit=crop&w=400&q=80",
    "rating": 4.3,
    "reviews": 1679,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 16
  },
  {
    "id": "158",
    "name": "Nova Rug 158",
    "description": "Premium quality Rug designed for modern lifestyles. High performance meets elegant design in this Nova series.",
    "price": 4199,
    "originalPrice": 5767,
    "category": "premium",
    "image": "https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&w=400&q=80",
    "rating": 4.1,
    "reviews": 1982,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 45
  },
  {
    "id": "159",
    "name": "Ultra Sofa Cover 159",
    "description": "Premium quality Sofa Cover designed for modern lifestyles. High performance meets elegant design in this Ultra series.",
    "price": 1377,
    "originalPrice": 1687,
    "category": "problem-solving",
    "image": "https://images.unsplash.com/photo-1595341888016-a392ef81b7de?auto=format&fit=crop&w=400&q=80",
    "rating": 4.7,
    "reviews": 886,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 8
  },
  {
    "id": "160",
    "name": "Nova Wall Art 160",
    "description": "Premium quality Wall Art designed for modern lifestyles. High performance meets elegant design in this Nova series.",
    "price": 849,
    "originalPrice": 1161,
    "category": "trending",
    "image": "https://images.unsplash.com/photo-1605810230434-7631ac76ec81?auto=format&fit=crop&w=400&q=80",
    "rating": 4.5,
    "reviews": 1200,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 33
  },
  {
    "id": "161",
    "name": "Classic Clock 161",
    "description": "Premium quality Clock designed for modern lifestyles. High performance meets elegant design in this Classic series.",
    "price": 396,
    "originalPrice": 448,
    "category": "under-499",
    "image": "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=400&q=80",
    "rating": 4.1,
    "reviews": 92,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 37
  },
  {
    "id": "162",
    "name": "Aero Plant Pot 162",
    "description": "Premium quality Plant Pot designed for modern lifestyles. High performance meets elegant design in this Aero series.",
    "price": 243,
    "originalPrice": 274,
    "category": "under-499",
    "image": "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=400&q=80",
    "rating": 4.5,
    "reviews": 845,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 22
  },
  {
    "id": "163",
    "name": "Zen Watering Can 163",
    "description": "Premium quality Watering Can designed for modern lifestyles. High performance meets elegant design in this Zen series.",
    "price": 491,
    "originalPrice": 657,
    "category": "under-499",
    "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=400&q=80",
    "rating": 4.3,
    "reviews": 957,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 48
  },
  {
    "id": "164",
    "name": "Classic Garden Tools 164",
    "description": "Premium quality Garden Tools designed for modern lifestyles. High performance meets elegant design in this Classic series.",
    "price": 1726,
    "originalPrice": 2319,
    "category": "problem-solving",
    "image": "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=400&q=80",
    "rating": 4.7,
    "reviews": 1731,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 45
  },
  {
    "id": "165",
    "name": "Zen Umbrella 165",
    "description": "Premium quality Umbrella designed for modern lifestyles. High performance meets elegant design in this Zen series.",
    "price": 470,
    "originalPrice": 564,
    "category": "under-499",
    "image": "https://images.unsplash.com/photo-1505740106531-4243f3831c78?auto=format&fit=crop&w=400&q=80",
    "rating": 4.8,
    "reviews": 1510,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 49
  },
  {
    "id": "166",
    "name": "Elite Raincoat 166",
    "description": "Premium quality Raincoat designed for modern lifestyles. High performance meets elegant design in this Elite series.",
    "price": 1419,
    "originalPrice": 1666,
    "category": "trending",
    "image": "https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=400&q=80",
    "rating": 4.5,
    "reviews": 666,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 42
  },
  {
    "id": "167",
    "name": "Smart Winter Jacket 167",
    "description": "Premium quality Winter Jacket designed for modern lifestyles. High performance meets elegant design in this Smart series.",
    "price": 4877,
    "originalPrice": 5515,
    "category": "premium",
    "image": "https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=400&q=80",
    "rating": 4.9,
    "reviews": 1176,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 26
  },
  {
    "id": "168",
    "name": "Elite Sweater 168",
    "description": "Premium quality Sweater designed for modern lifestyles. High performance meets elegant design in this Elite series.",
    "price": 1379,
    "originalPrice": 1609,
    "category": "trending",
    "image": "https://images.unsplash.com/photo-1491553895911-0055eca6402d?auto=format&fit=crop&w=400&q=80",
    "rating": 4.9,
    "reviews": 788,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 24
  },
  {
    "id": "169",
    "name": "Swift T-Shirt 169",
    "description": "Premium quality T-Shirt designed for modern lifestyles. High performance meets elegant design in this Swift series.",
    "price": 419,
    "originalPrice": 466,
    "category": "under-499",
    "image": "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=400&q=80",
    "rating": 4.5,
    "reviews": 1674,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 2
  },
  {
    "id": "170",
    "name": "Neo Jeans 170",
    "description": "Premium quality Jeans designed for modern lifestyles. High performance meets elegant design in this Neo series.",
    "price": 1723,
    "originalPrice": 2308,
    "category": "trending",
    "image": "https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=400&q=80",
    "rating": 4.3,
    "reviews": 1725,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 11
  },
  {
    "id": "171",
    "name": "Nova Socks 171",
    "description": "Premium quality Socks designed for modern lifestyles. High performance meets elegant design in this Nova series.",
    "price": 160,
    "originalPrice": 208,
    "category": "under-499",
    "image": "https://images.unsplash.com/photo-1581235720704-06d3acfcb36f?auto=format&fit=crop&w=400&q=80",
    "rating": 4.1,
    "reviews": 1366,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 39
  },
  {
    "id": "172",
    "name": "Pure Sneakers 172",
    "description": "Premium quality Sneakers designed for modern lifestyles. High performance meets elegant design in this Pure series.",
    "price": 3641,
    "originalPrice": 4461,
    "category": "premium",
    "image": "https://images.unsplash.com/photo-1564466809058-bf4114d55352?auto=format&fit=crop&w=400&q=80",
    "rating": 4.9,
    "reviews": 1961,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 36
  },
  {
    "id": "173",
    "name": "Pro Running Shoes 173",
    "description": "Premium quality Running Shoes designed for modern lifestyles. High performance meets elegant design in this Pro series.",
    "price": 2914,
    "originalPrice": 3818,
    "category": "trending",
    "image": "https://images.unsplash.com/photo-1593640408182-31c70c8268f5?auto=format&fit=crop&w=400&q=80",
    "rating": 4,
    "reviews": 269,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 47
  },
  {
    "id": "174",
    "name": "Neo Sandals 174",
    "description": "Premium quality Sandals designed for modern lifestyles. High performance meets elegant design in this Neo series.",
    "price": 389,
    "originalPrice": 431,
    "category": "under-499",
    "image": "https://images.unsplash.com/photo-1507646227500-4d389b0012be?auto=format&fit=crop&w=400&q=80",
    "rating": 4.4,
    "reviews": 130,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 21
  },
  {
    "id": "175",
    "name": "Aero Flip Flops 175",
    "description": "Premium quality Flip Flops designed for modern lifestyles. High performance meets elegant design in this Aero series.",
    "price": 200,
    "originalPrice": 262,
    "category": "under-499",
    "image": "https://images.unsplash.com/photo-1620987278429-ab178d6ce542?auto=format&fit=crop&w=400&q=80",
    "rating": 4.1,
    "reviews": 108,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 6
  },
  {
    "id": "176",
    "name": "Modern Belt 176",
    "description": "Premium quality Belt designed for modern lifestyles. High performance meets elegant design in this Modern series.",
    "price": 337,
    "originalPrice": 402,
    "category": "under-499",
    "image": "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?auto=format&fit=crop&w=400&q=80",
    "rating": 4.8,
    "reviews": 158,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 32
  },
  {
    "id": "177",
    "name": "Aero Tie 177",
    "description": "Premium quality Tie designed for modern lifestyles. High performance meets elegant design in this Aero series.",
    "price": 315,
    "originalPrice": 418,
    "category": "under-499",
    "image": "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?auto=format&fit=crop&w=400&q=80",
    "rating": 4.2,
    "reviews": 145,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 13
  },
  {
    "id": "178",
    "name": "Prime Scarf 178",
    "description": "Premium quality Scarf designed for modern lifestyles. High performance meets elegant design in this Prime series.",
    "price": 439,
    "originalPrice": 518,
    "category": "under-499",
    "image": "https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&w=400&q=80",
    "rating": 4.6,
    "reviews": 823,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 14
  },
  {
    "id": "179",
    "name": "Elite Gloves 179",
    "description": "Premium quality Gloves designed for modern lifestyles. High performance meets elegant design in this Elite series.",
    "price": 280,
    "originalPrice": 359,
    "category": "under-499",
    "image": "https://images.unsplash.com/photo-1595341888016-a392ef81b7de?auto=format&fit=crop&w=400&q=80",
    "rating": 4.2,
    "reviews": 1420,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 35
  },
  {
    "id": "180",
    "name": "Pro Hat 180",
    "description": "Premium quality Hat designed for modern lifestyles. High performance meets elegant design in this Pro series.",
    "price": 445,
    "originalPrice": 527,
    "category": "under-499",
    "image": "https://images.unsplash.com/photo-1605810230434-7631ac76ec81?auto=format&fit=crop&w=400&q=80",
    "rating": 4.5,
    "reviews": 731,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 32
  },
  {
    "id": "181",
    "name": "Titan Cap 181",
    "description": "Premium quality Cap designed for modern lifestyles. High performance meets elegant design in this Titan series.",
    "price": 345,
    "originalPrice": 428,
    "category": "under-499",
    "image": "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=400&q=80",
    "rating": 5,
    "reviews": 1467,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 41
  },
  {
    "id": "182",
    "name": "Neo Beanie 182",
    "description": "Premium quality Beanie designed for modern lifestyles. High performance meets elegant design in this Neo series.",
    "price": 285,
    "originalPrice": 390,
    "category": "under-499",
    "image": "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=400&q=80",
    "rating": 4.9,
    "reviews": 249,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 24
  },
  {
    "id": "183",
    "name": "Pure Notebook 183",
    "description": "Premium quality Notebook designed for modern lifestyles. High performance meets elegant design in this Pure series.",
    "price": 162,
    "originalPrice": 222,
    "category": "under-499",
    "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=400&q=80",
    "rating": 4.3,
    "reviews": 1792,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 1
  },
  {
    "id": "184",
    "name": "Zen Pen Set 184",
    "description": "Premium quality Pen Set designed for modern lifestyles. High performance meets elegant design in this Zen series.",
    "price": 236,
    "originalPrice": 279,
    "category": "under-499",
    "image": "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=400&q=80",
    "rating": 4.7,
    "reviews": 1419,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 37
  },
  {
    "id": "185",
    "name": "Smart Desk Organizer 185",
    "description": "Premium quality Desk Organizer designed for modern lifestyles. High performance meets elegant design in this Smart series.",
    "price": 577,
    "originalPrice": 658,
    "category": "problem-solving",
    "image": "https://images.unsplash.com/photo-1505740106531-4243f3831c78?auto=format&fit=crop&w=400&q=80",
    "rating": 4.1,
    "reviews": 756,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 28
  },
  {
    "id": "186",
    "name": "Swift File Folder 186",
    "description": "Premium quality File Folder designed for modern lifestyles. High performance meets elegant design in this Swift series.",
    "price": 108,
    "originalPrice": 147,
    "category": "under-499",
    "image": "https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=400&q=80",
    "rating": 4.8,
    "reviews": 1418,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 23
  },
  {
    "id": "187",
    "name": "Nova Stapler 187",
    "description": "Premium quality Stapler designed for modern lifestyles. High performance meets elegant design in this Nova series.",
    "price": 161,
    "originalPrice": 194,
    "category": "under-499",
    "image": "https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=400&q=80",
    "rating": 4.7,
    "reviews": 292,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 1
  },
  {
    "id": "188",
    "name": "Aero Calculator 188",
    "description": "Premium quality Calculator designed for modern lifestyles. High performance meets elegant design in this Aero series.",
    "price": 255,
    "originalPrice": 354,
    "category": "under-499",
    "image": "https://images.unsplash.com/photo-1491553895911-0055eca6402d?auto=format&fit=crop&w=400&q=80",
    "rating": 4.1,
    "reviews": 1667,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 10
  },
  {
    "id": "189",
    "name": "Hyper Flashlight 189",
    "description": "Premium quality Flashlight designed for modern lifestyles. High performance meets elegant design in this Hyper series.",
    "price": 441,
    "originalPrice": 520,
    "category": "under-499",
    "image": "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=400&q=80",
    "rating": 4.1,
    "reviews": 503,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 24
  },
  {
    "id": "190",
    "name": "Smart Tool Kit 190",
    "description": "Premium quality Tool Kit designed for modern lifestyles. High performance meets elegant design in this Smart series.",
    "price": 2911,
    "originalPrice": 3879,
    "category": "premium",
    "image": "https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=400&q=80",
    "rating": 4.8,
    "reviews": 1955,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 30
  },
  {
    "id": "191",
    "name": "Classic Measuring Tape 191",
    "description": "Premium quality Measuring Tape designed for modern lifestyles. High performance meets elegant design in this Classic series.",
    "price": 137,
    "originalPrice": 174,
    "category": "under-499",
    "image": "https://images.unsplash.com/photo-1581235720704-06d3acfcb36f?auto=format&fit=crop&w=400&q=80",
    "rating": 4.9,
    "reviews": 1020,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 39
  },
  {
    "id": "192",
    "name": "Pro Hammer 192",
    "description": "Premium quality Hammer designed for modern lifestyles. High performance meets elegant design in this Pro series.",
    "price": 274,
    "originalPrice": 351,
    "category": "under-499",
    "image": "https://images.unsplash.com/photo-1564466809058-bf4114d55352?auto=format&fit=crop&w=400&q=80",
    "rating": 4.7,
    "reviews": 343,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 43
  },
  {
    "id": "193",
    "name": "Elite Screwdriver Set 193",
    "description": "Premium quality Screwdriver Set designed for modern lifestyles. High performance meets elegant design in this Elite series.",
    "price": 629,
    "originalPrice": 844,
    "category": "problem-solving",
    "image": "https://images.unsplash.com/photo-1593640408182-31c70c8268f5?auto=format&fit=crop&w=400&q=80",
    "rating": 4.7,
    "reviews": 1115,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 13
  },
  {
    "id": "194",
    "name": "Neo Wrench 194",
    "description": "Premium quality Wrench designed for modern lifestyles. High performance meets elegant design in this Neo series.",
    "price": 323,
    "originalPrice": 404,
    "category": "under-499",
    "image": "https://images.unsplash.com/photo-1507646227500-4d389b0012be?auto=format&fit=crop&w=400&q=80",
    "rating": 4.5,
    "reviews": 1591,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 16
  },
  {
    "id": "195",
    "name": "Pro Pliers 195",
    "description": "Premium quality Pliers designed for modern lifestyles. High performance meets elegant design in this Pro series.",
    "price": 318,
    "originalPrice": 407,
    "category": "under-499",
    "image": "https://images.unsplash.com/photo-1620987278429-ab178d6ce542?auto=format&fit=crop&w=400&q=80",
    "rating": 4.8,
    "reviews": 665,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 29
  },
  {
    "id": "196",
    "name": "Titan Duct Tape 196",
    "description": "Premium quality Duct Tape designed for modern lifestyles. High performance meets elegant design in this Titan series.",
    "price": 109,
    "originalPrice": 152,
    "category": "under-499",
    "image": "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?auto=format&fit=crop&w=400&q=80",
    "rating": 4.5,
    "reviews": 120,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 32
  },
  {
    "id": "197",
    "name": "Titan Glue Gun 197",
    "description": "Premium quality Glue Gun designed for modern lifestyles. High performance meets elegant design in this Titan series.",
    "price": 775,
    "originalPrice": 881,
    "category": "problem-solving",
    "image": "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?auto=format&fit=crop&w=400&q=80",
    "rating": 4,
    "reviews": 1069,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 17
  },
  {
    "id": "198",
    "name": "Aero Batteries 198",
    "description": "Premium quality Batteries designed for modern lifestyles. High performance meets elegant design in this Aero series.",
    "price": 233,
    "originalPrice": 294,
    "category": "under-499",
    "image": "https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&w=400&q=80",
    "rating": 4.1,
    "reviews": 1065,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 49
  },
  {
    "id": "199",
    "name": "Ultra Light Bulbs 199",
    "description": "Premium quality Light Bulbs designed for modern lifestyles. High performance meets elegant design in this Ultra series.",
    "price": 153,
    "originalPrice": 182,
    "category": "under-499",
    "image": "https://images.unsplash.com/photo-1595341888016-a392ef81b7de?auto=format&fit=crop&w=400&q=80",
    "rating": 4,
    "reviews": 1005,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 14
  },
  {
    "id": "200",
    "name": "Smart Backpack 200",
    "description": "Premium quality Backpack designed for modern lifestyles. High performance meets elegant design in this Smart series.",
    "price": 1412,
    "originalPrice": 1613,
    "category": "trending",
    "image": "https://images.unsplash.com/photo-1605810230434-7631ac76ec81?auto=format&fit=crop&w=400&q=80",
    "rating": 4.8,
    "reviews": 1761,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 38
  },
  {
    "id": "201",
    "name": "Prime Messenger Bag 201",
    "description": "Premium quality Messenger Bag designed for modern lifestyles. High performance meets elegant design in this Prime series.",
    "price": 2119,
    "originalPrice": 2451,
    "category": "trending",
    "image": "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=400&q=80",
    "rating": 4.5,
    "reviews": 356,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 15
  },
  {
    "id": "202",
    "name": "Prime Handbag 202",
    "description": "Premium quality Handbag designed for modern lifestyles. High performance meets elegant design in this Prime series.",
    "price": 2667,
    "originalPrice": 3438,
    "category": "trending",
    "image": "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=400&q=80",
    "rating": 4.6,
    "reviews": 1927,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 35
  },
  {
    "id": "203",
    "name": "Classic Duffel Bag 203",
    "description": "Premium quality Duffel Bag designed for modern lifestyles. High performance meets elegant design in this Classic series.",
    "price": 2603,
    "originalPrice": 3015,
    "category": "trending",
    "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=400&q=80",
    "rating": 4.7,
    "reviews": 122,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 21
  },
  {
    "id": "204",
    "name": "Titan Smart Watch 204",
    "description": "Premium quality Smart Watch designed for modern lifestyles. High performance meets elegant design in this Titan series.",
    "price": 4025,
    "originalPrice": 4508,
    "category": "premium",
    "image": "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=400&q=80",
    "rating": 4.7,
    "reviews": 1550,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 3
  },
  {
    "id": "205",
    "name": "Modern Analog Watch 205",
    "description": "Premium quality Analog Watch designed for modern lifestyles. High performance meets elegant design in this Modern series.",
    "price": 3594,
    "originalPrice": 4517,
    "category": "premium",
    "image": "https://images.unsplash.com/photo-1505740106531-4243f3831c78?auto=format&fit=crop&w=400&q=80",
    "rating": 4.6,
    "reviews": 1355,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 24
  },
  {
    "id": "206",
    "name": "Hyper Wireless Earbuds 206",
    "description": "Premium quality Wireless Earbuds designed for modern lifestyles. High performance meets elegant design in this Hyper series.",
    "price": 1660,
    "originalPrice": 2247,
    "category": "trending",
    "image": "https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=400&q=80",
    "rating": 5,
    "reviews": 1237,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 4
  },
  {
    "id": "207",
    "name": "Nova Headphones 207",
    "description": "Premium quality Headphones designed for modern lifestyles. High performance meets elegant design in this Nova series.",
    "price": 4017,
    "originalPrice": 5311,
    "category": "premium",
    "image": "https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=400&q=80",
    "rating": 4.5,
    "reviews": 359,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 41
  },
  {
    "id": "208",
    "name": "Pure LED Desk Lamp 208",
    "description": "Premium quality LED Desk Lamp designed for modern lifestyles. High performance meets elegant design in this Pure series.",
    "price": 783,
    "originalPrice": 933,
    "category": "problem-solving",
    "image": "https://images.unsplash.com/photo-1491553895911-0055eca6402d?auto=format&fit=crop&w=400&q=80",
    "rating": 4.1,
    "reviews": 1143,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 45
  },
  {
    "id": "209",
    "name": "Smart Portable Charger 209",
    "description": "Premium quality Portable Charger designed for modern lifestyles. High performance meets elegant design in this Smart series.",
    "price": 870,
    "originalPrice": 1027,
    "category": "problem-solving",
    "image": "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=400&q=80",
    "rating": 4.7,
    "reviews": 293,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 38
  },
  {
    "id": "210",
    "name": "Ultra Yoga Mat 210",
    "description": "Premium quality Yoga Mat designed for modern lifestyles. High performance meets elegant design in this Ultra series.",
    "price": 365,
    "originalPrice": 504,
    "category": "under-499",
    "image": "https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=400&q=80",
    "rating": 4.3,
    "reviews": 1773,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 15
  },
  {
    "id": "211",
    "name": "Titan Water Bottle 211",
    "description": "Premium quality Water Bottle designed for modern lifestyles. High performance meets elegant design in this Titan series.",
    "price": 331,
    "originalPrice": 428,
    "category": "under-499",
    "image": "https://images.unsplash.com/photo-1581235720704-06d3acfcb36f?auto=format&fit=crop&w=400&q=80",
    "rating": 4.6,
    "reviews": 64,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 31
  },
  {
    "id": "212",
    "name": "Pro Gaming Mouse 212",
    "description": "Premium quality Gaming Mouse designed for modern lifestyles. High performance meets elegant design in this Pro series.",
    "price": 3589,
    "originalPrice": 4730,
    "category": "premium",
    "image": "https://images.unsplash.com/photo-1564466809058-bf4114d55352?auto=format&fit=crop&w=400&q=80",
    "rating": 5,
    "reviews": 1740,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 12
  },
  {
    "id": "213",
    "name": "Ultra Mechanical Keyboard 213",
    "description": "Premium quality Mechanical Keyboard designed for modern lifestyles. High performance meets elegant design in this Ultra series.",
    "price": 5334,
    "originalPrice": 6145,
    "category": "premium",
    "image": "https://images.unsplash.com/photo-1593640408182-31c70c8268f5?auto=format&fit=crop&w=400&q=80",
    "rating": 4.4,
    "reviews": 612,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 45
  },
  {
    "id": "214",
    "name": "Ultra Smartphone 214",
    "description": "Premium quality Smartphone designed for modern lifestyles. High performance meets elegant design in this Ultra series.",
    "price": 47112,
    "originalPrice": 53433,
    "category": "premium",
    "image": "https://images.unsplash.com/photo-1507646227500-4d389b0012be?auto=format&fit=crop&w=400&q=80",
    "rating": 4.9,
    "reviews": 1647,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 22
  },
  {
    "id": "215",
    "name": "Classic Laptop 215",
    "description": "Premium quality Laptop designed for modern lifestyles. High performance meets elegant design in this Classic series.",
    "price": 52338,
    "originalPrice": 64866,
    "category": "premium",
    "image": "https://images.unsplash.com/photo-1620987278429-ab178d6ce542?auto=format&fit=crop&w=400&q=80",
    "rating": 4.1,
    "reviews": 1384,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 9
  },
  {
    "id": "216",
    "name": "Swift Hand Gripper 216",
    "description": "Premium quality Hand Gripper designed for modern lifestyles. High performance meets elegant design in this Swift series.",
    "price": 327,
    "originalPrice": 435,
    "category": "under-499",
    "image": "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?auto=format&fit=crop&w=400&q=80",
    "rating": 4.4,
    "reviews": 1462,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 16
  },
  {
    "id": "217",
    "name": "Prime Resistance Band 217",
    "description": "Premium quality Resistance Band designed for modern lifestyles. High performance meets elegant design in this Prime series.",
    "price": 522,
    "originalPrice": 714,
    "category": "trending",
    "image": "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?auto=format&fit=crop&w=400&q=80",
    "rating": 4.5,
    "reviews": 966,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 22
  },
  {
    "id": "218",
    "name": "Swift Dumbbells 218",
    "description": "Premium quality Dumbbells designed for modern lifestyles. High performance meets elegant design in this Swift series.",
    "price": 1737,
    "originalPrice": 2143,
    "category": "trending",
    "image": "https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&w=400&q=80",
    "rating": 4.7,
    "reviews": 1559,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 15
  },
  {
    "id": "219",
    "name": "Modern Sunglasses 219",
    "description": "Premium quality Sunglasses designed for modern lifestyles. High performance meets elegant design in this Modern series.",
    "price": 950,
    "originalPrice": 1050,
    "category": "trending",
    "image": "https://images.unsplash.com/photo-1595341888016-a392ef81b7de?auto=format&fit=crop&w=400&q=80",
    "rating": 4.6,
    "reviews": 1904,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 32
  },
  {
    "id": "220",
    "name": "Neo Wallet 220",
    "description": "Premium quality Wallet designed for modern lifestyles. High performance meets elegant design in this Neo series.",
    "price": 342,
    "originalPrice": 447,
    "category": "under-499",
    "image": "https://images.unsplash.com/photo-1605810230434-7631ac76ec81?auto=format&fit=crop&w=400&q=80",
    "rating": 4.6,
    "reviews": 1642,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 6
  },
  {
    "id": "221",
    "name": "Titan Phone Case 221",
    "description": "Premium quality Phone Case designed for modern lifestyles. High performance meets elegant design in this Titan series.",
    "price": 190,
    "originalPrice": 226,
    "category": "under-499",
    "image": "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=400&q=80",
    "rating": 4.7,
    "reviews": 607,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 12
  },
  {
    "id": "222",
    "name": "Smart Laptop Stand 222",
    "description": "Premium quality Laptop Stand designed for modern lifestyles. High performance meets elegant design in this Smart series.",
    "price": 1420,
    "originalPrice": 1908,
    "category": "problem-solving",
    "image": "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=400&q=80",
    "rating": 4.5,
    "reviews": 15,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 47
  },
  {
    "id": "223",
    "name": "Aero Bluetooth Speaker 223",
    "description": "Premium quality Bluetooth Speaker designed for modern lifestyles. High performance meets elegant design in this Aero series.",
    "price": 2124,
    "originalPrice": 2553,
    "category": "trending",
    "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=400&q=80",
    "rating": 4,
    "reviews": 1249,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 45
  },
  {
    "id": "224",
    "name": "Smart Coffee Maker 224",
    "description": "Premium quality Coffee Maker designed for modern lifestyles. High performance meets elegant design in this Smart series.",
    "price": 6363,
    "originalPrice": 8281,
    "category": "premium",
    "image": "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=400&q=80",
    "rating": 4.7,
    "reviews": 879,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 17
  },
  {
    "id": "225",
    "name": "Neo Air Purifier 225",
    "description": "Premium quality Air Purifier designed for modern lifestyles. High performance meets elegant design in this Neo series.",
    "price": 10730,
    "originalPrice": 13879,
    "category": "premium",
    "image": "https://images.unsplash.com/photo-1505740106531-4243f3831c78?auto=format&fit=crop&w=400&q=80",
    "rating": 4.7,
    "reviews": 540,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 13
  },
  {
    "id": "226",
    "name": "Neo Humidifier 226",
    "description": "Premium quality Humidifier designed for modern lifestyles. High performance meets elegant design in this Neo series.",
    "price": 1557,
    "originalPrice": 1983,
    "category": "problem-solving",
    "image": "https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=400&q=80",
    "rating": 5,
    "reviews": 1096,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 48
  },
  {
    "id": "227",
    "name": "Modern Fitness Tracker 227",
    "description": "Premium quality Fitness Tracker designed for modern lifestyles. High performance meets elegant design in this Modern series.",
    "price": 2859,
    "originalPrice": 3507,
    "category": "trending",
    "image": "https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=400&q=80",
    "rating": 4.5,
    "reviews": 618,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 39
  },
  {
    "id": "228",
    "name": "Hyper Travel Pillow 228",
    "description": "Premium quality Travel Pillow designed for modern lifestyles. High performance meets elegant design in this Hyper series.",
    "price": 449,
    "originalPrice": 564,
    "category": "under-499",
    "image": "https://images.unsplash.com/photo-1491553895911-0055eca6402d?auto=format&fit=crop&w=400&q=80",
    "rating": 4.4,
    "reviews": 865,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 47
  },
  {
    "id": "229",
    "name": "Pure Electric Shaver 229",
    "description": "Premium quality Electric Shaver designed for modern lifestyles. High performance meets elegant design in this Pure series.",
    "price": 2892,
    "originalPrice": 3512,
    "category": "problem-solving",
    "image": "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=400&q=80",
    "rating": 4.9,
    "reviews": 1388,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 1
  },
  {
    "id": "230",
    "name": "Pure Action Camera 230",
    "description": "Premium quality Action Camera designed for modern lifestyles. High performance meets elegant design in this Pure series.",
    "price": 22231,
    "originalPrice": 27257,
    "category": "premium",
    "image": "https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=400&q=80",
    "rating": 4.7,
    "reviews": 371,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 23
  },
  {
    "id": "231",
    "name": "Smart Drone 231",
    "description": "Premium quality Drone designed for modern lifestyles. High performance meets elegant design in this Smart series.",
    "price": 53624,
    "originalPrice": 72392,
    "category": "premium",
    "image": "https://images.unsplash.com/photo-1581235720704-06d3acfcb36f?auto=format&fit=crop&w=400&q=80",
    "rating": 5,
    "reviews": 583,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 25
  },
  {
    "id": "232",
    "name": "Aero Monitor 232",
    "description": "Premium quality Monitor designed for modern lifestyles. High performance meets elegant design in this Aero series.",
    "price": 15798,
    "originalPrice": 20509,
    "category": "premium",
    "image": "https://images.unsplash.com/photo-1564466809058-bf4114d55352?auto=format&fit=crop&w=400&q=80",
    "rating": 4.3,
    "reviews": 1511,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 12
  },
  {
    "id": "233",
    "name": "Neo Office Chair 233",
    "description": "Premium quality Office Chair designed for modern lifestyles. High performance meets elegant design in this Neo series.",
    "price": 13105,
    "originalPrice": 18022,
    "category": "premium",
    "image": "https://images.unsplash.com/photo-1593640408182-31c70c8268f5?auto=format&fit=crop&w=400&q=80",
    "rating": 5,
    "reviews": 1718,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 40
  },
  {
    "id": "234",
    "name": "Modern Standing Desk 234",
    "description": "Premium quality Standing Desk designed for modern lifestyles. High performance meets elegant design in this Modern series.",
    "price": 21880,
    "originalPrice": 25178,
    "category": "premium",
    "image": "https://images.unsplash.com/photo-1507646227500-4d389b0012be?auto=format&fit=crop&w=400&q=80",
    "rating": 4.2,
    "reviews": 1291,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 1
  },
  {
    "id": "235",
    "name": "Prime Coffee Beans 235",
    "description": "Premium quality Coffee Beans designed for modern lifestyles. High performance meets elegant design in this Prime series.",
    "price": 405,
    "originalPrice": 478,
    "category": "under-499",
    "image": "https://images.unsplash.com/photo-1620987278429-ab178d6ce542?auto=format&fit=crop&w=400&q=80",
    "rating": 4.3,
    "reviews": 1551,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 17
  },
  {
    "id": "236",
    "name": "Pure Electric Kettle 236",
    "description": "Premium quality Electric Kettle designed for modern lifestyles. High performance meets elegant design in this Pure series.",
    "price": 1364,
    "originalPrice": 1721,
    "category": "problem-solving",
    "image": "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?auto=format&fit=crop&w=400&q=80",
    "rating": 4.4,
    "reviews": 621,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 35
  },
  {
    "id": "237",
    "name": "Titan Air Fryer 237",
    "description": "Premium quality Air Fryer designed for modern lifestyles. High performance meets elegant design in this Titan series.",
    "price": 8620,
    "originalPrice": 11325,
    "category": "premium",
    "image": "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?auto=format&fit=crop&w=400&q=80",
    "rating": 4.6,
    "reviews": 798,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 29
  },
  {
    "id": "238",
    "name": "Zen Rice Cooker 238",
    "description": "Premium quality Rice Cooker designed for modern lifestyles. High performance meets elegant design in this Zen series.",
    "price": 3374,
    "originalPrice": 3798,
    "category": "problem-solving",
    "image": "https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&w=400&q=80",
    "rating": 4.5,
    "reviews": 1924,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 48
  },
  {
    "id": "239",
    "name": "Zen Yoga Block 239",
    "description": "Premium quality Yoga Block designed for modern lifestyles. High performance meets elegant design in this Zen series.",
    "price": 252,
    "originalPrice": 334,
    "category": "under-499",
    "image": "https://images.unsplash.com/photo-1595341888016-a392ef81b7de?auto=format&fit=crop&w=400&q=80",
    "rating": 4.7,
    "reviews": 748,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 8
  },
  {
    "id": "240",
    "name": "Neo Foam Roller 240",
    "description": "Premium quality Foam Roller designed for modern lifestyles. High performance meets elegant design in this Neo series.",
    "price": 927,
    "originalPrice": 1156,
    "category": "problem-solving",
    "image": "https://images.unsplash.com/photo-1605810230434-7631ac76ec81?auto=format&fit=crop&w=400&q=80",
    "rating": 4.3,
    "reviews": 322,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 16
  },
  {
    "id": "241",
    "name": "Aero Massage Gun 241",
    "description": "Premium quality Massage Gun designed for modern lifestyles. High performance meets elegant design in this Aero series.",
    "price": 4810,
    "originalPrice": 5993,
    "category": "premium",
    "image": "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=400&q=80",
    "rating": 4.9,
    "reviews": 1707,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 35
  },
  {
    "id": "242",
    "name": "Prime Electric Toothbrush 242",
    "description": "Premium quality Electric Toothbrush designed for modern lifestyles. High performance meets elegant design in this Prime series.",
    "price": 1780,
    "originalPrice": 2027,
    "category": "problem-solving",
    "image": "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=400&q=80",
    "rating": 5,
    "reviews": 327,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 40
  },
  {
    "id": "243",
    "name": "Neo Hair Dryer 243",
    "description": "Premium quality Hair Dryer designed for modern lifestyles. High performance meets elegant design in this Neo series.",
    "price": 1348,
    "originalPrice": 1646,
    "category": "trending",
    "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=400&q=80",
    "rating": 4.7,
    "reviews": 777,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 3
  },
  {
    "id": "244",
    "name": "Classic Straightener 244",
    "description": "Premium quality Straightener designed for modern lifestyles. High performance meets elegant design in this Classic series.",
    "price": 2814,
    "originalPrice": 3777,
    "category": "trending",
    "image": "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=400&q=80",
    "rating": 4.2,
    "reviews": 1987,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 42
  },
  {
    "id": "245",
    "name": "Aero Shaving Kit 245",
    "description": "Premium quality Shaving Kit designed for modern lifestyles. High performance meets elegant design in this Aero series.",
    "price": 378,
    "originalPrice": 491,
    "category": "under-499",
    "image": "https://images.unsplash.com/photo-1505740106531-4243f3831c78?auto=format&fit=crop&w=400&q=80",
    "rating": 4.1,
    "reviews": 1567,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 19
  },
  {
    "id": "246",
    "name": "Nova Perfume 246",
    "description": "Premium quality Perfume designed for modern lifestyles. High performance meets elegant design in this Nova series.",
    "price": 3274,
    "originalPrice": 3745,
    "category": "premium",
    "image": "https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=400&q=80",
    "rating": 4.7,
    "reviews": 1951,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 22
  },
  {
    "id": "247",
    "name": "Zen Skincare Set 247",
    "description": "Premium quality Skincare Set designed for modern lifestyles. High performance meets elegant design in this Zen series.",
    "price": 1236,
    "originalPrice": 1594,
    "category": "trending",
    "image": "https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=400&q=80",
    "rating": 4.8,
    "reviews": 322,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 19
  },
  {
    "id": "248",
    "name": "Elite Sunscreen 248",
    "description": "Premium quality Sunscreen designed for modern lifestyles. High performance meets elegant design in this Elite series.",
    "price": 355,
    "originalPrice": 478,
    "category": "under-499",
    "image": "https://images.unsplash.com/photo-1491553895911-0055eca6402d?auto=format&fit=crop&w=400&q=80",
    "rating": 4.7,
    "reviews": 747,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 26
  },
  {
    "id": "249",
    "name": "Smart Lip Balm 249",
    "description": "Premium quality Lip Balm designed for modern lifestyles. High performance meets elegant design in this Smart series.",
    "price": 167,
    "originalPrice": 202,
    "category": "under-499",
    "image": "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=400&q=80",
    "rating": 4.1,
    "reviews": 1365,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 14
  },
  {
    "id": "250",
    "name": "Swift Shampoo 250",
    "description": "Premium quality Shampoo designed for modern lifestyles. High performance meets elegant design in this Swift series.",
    "price": 274,
    "originalPrice": 357,
    "category": "under-499",
    "image": "https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=400&q=80",
    "rating": 4,
    "reviews": 1773,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 19
  },
  {
    "id": "251",
    "name": "Hyper Conditioner 251",
    "description": "Premium quality Conditioner designed for modern lifestyles. High performance meets elegant design in this Hyper series.",
    "price": 269,
    "originalPrice": 329,
    "category": "under-499",
    "image": "https://images.unsplash.com/photo-1581235720704-06d3acfcb36f?auto=format&fit=crop&w=400&q=80",
    "rating": 4.6,
    "reviews": 611,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 20
  },
  {
    "id": "252",
    "name": "Aero Body Wash 252",
    "description": "Premium quality Body Wash designed for modern lifestyles. High performance meets elegant design in this Aero series.",
    "price": 175,
    "originalPrice": 205,
    "category": "under-499",
    "image": "https://images.unsplash.com/photo-1564466809058-bf4114d55352?auto=format&fit=crop&w=400&q=80",
    "rating": 4.4,
    "reviews": 797,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 45
  },
  {
    "id": "253",
    "name": "Neo Face Wash 253",
    "description": "Premium quality Face Wash designed for modern lifestyles. High performance meets elegant design in this Neo series.",
    "price": 165,
    "originalPrice": 214,
    "category": "under-499",
    "image": "https://images.unsplash.com/photo-1593640408182-31c70c8268f5?auto=format&fit=crop&w=400&q=80",
    "rating": 4.5,
    "reviews": 282,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 36
  },
  {
    "id": "254",
    "name": "Smart Towel Set 254",
    "description": "Premium quality Towel Set designed for modern lifestyles. High performance meets elegant design in this Smart series.",
    "price": 846,
    "originalPrice": 1111,
    "category": "trending",
    "image": "https://images.unsplash.com/photo-1507646227500-4d389b0012be?auto=format&fit=crop&w=400&q=80",
    "rating": 4.4,
    "reviews": 1128,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 23
  },
  {
    "id": "255",
    "name": "Pro Bed Sheets 255",
    "description": "Premium quality Bed Sheets designed for modern lifestyles. High performance meets elegant design in this Pro series.",
    "price": 1419,
    "originalPrice": 1794,
    "category": "trending",
    "image": "https://images.unsplash.com/photo-1620987278429-ab178d6ce542?auto=format&fit=crop&w=400&q=80",
    "rating": 4.5,
    "reviews": 1892,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 30
  },
  {
    "id": "256",
    "name": "Titan Pillow Case 256",
    "description": "Premium quality Pillow Case designed for modern lifestyles. High performance meets elegant design in this Titan series.",
    "price": 343,
    "originalPrice": 465,
    "category": "under-499",
    "image": "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?auto=format&fit=crop&w=400&q=80",
    "rating": 4,
    "reviews": 810,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 40
  },
  {
    "id": "257",
    "name": "Modern Curtains 257",
    "description": "Premium quality Curtains designed for modern lifestyles. High performance meets elegant design in this Modern series.",
    "price": 1617,
    "originalPrice": 2080,
    "category": "trending",
    "image": "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?auto=format&fit=crop&w=400&q=80",
    "rating": 4.5,
    "reviews": 573,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 48
  },
  {
    "id": "258",
    "name": "Elite Rug 258",
    "description": "Premium quality Rug designed for modern lifestyles. High performance meets elegant design in this Elite series.",
    "price": 4395,
    "originalPrice": 5440,
    "category": "premium",
    "image": "https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&w=400&q=80",
    "rating": 4.8,
    "reviews": 1669,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 22
  },
  {
    "id": "259",
    "name": "Zen Sofa Cover 259",
    "description": "Premium quality Sofa Cover designed for modern lifestyles. High performance meets elegant design in this Zen series.",
    "price": 1030,
    "originalPrice": 1234,
    "category": "problem-solving",
    "image": "https://images.unsplash.com/photo-1595341888016-a392ef81b7de?auto=format&fit=crop&w=400&q=80",
    "rating": 4.6,
    "reviews": 955,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 44
  },
  {
    "id": "260",
    "name": "Zen Wall Art 260",
    "description": "Premium quality Wall Art designed for modern lifestyles. High performance meets elegant design in this Zen series.",
    "price": 808,
    "originalPrice": 1031,
    "category": "trending",
    "image": "https://images.unsplash.com/photo-1605810230434-7631ac76ec81?auto=format&fit=crop&w=400&q=80",
    "rating": 4.7,
    "reviews": 1018,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 14
  },
  {
    "id": "261",
    "name": "Pro Clock 261",
    "description": "Premium quality Clock designed for modern lifestyles. High performance meets elegant design in this Pro series.",
    "price": 459,
    "originalPrice": 604,
    "category": "under-499",
    "image": "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=400&q=80",
    "rating": 4.3,
    "reviews": 506,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 12
  },
  {
    "id": "262",
    "name": "Smart Plant Pot 262",
    "description": "Premium quality Plant Pot designed for modern lifestyles. High performance meets elegant design in this Smart series.",
    "price": 203,
    "originalPrice": 244,
    "category": "under-499",
    "image": "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=400&q=80",
    "rating": 4.5,
    "reviews": 876,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 6
  },
  {
    "id": "263",
    "name": "Zen Watering Can 263",
    "description": "Premium quality Watering Can designed for modern lifestyles. High performance meets elegant design in this Zen series.",
    "price": 444,
    "originalPrice": 575,
    "category": "under-499",
    "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=400&q=80",
    "rating": 4.5,
    "reviews": 1882,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 45
  },
  {
    "id": "264",
    "name": "Prime Garden Tools 264",
    "description": "Premium quality Garden Tools designed for modern lifestyles. High performance meets elegant design in this Prime series.",
    "price": 1290,
    "originalPrice": 1568,
    "category": "problem-solving",
    "image": "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=400&q=80",
    "rating": 4,
    "reviews": 1278,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 8
  },
  {
    "id": "265",
    "name": "Swift Umbrella 265",
    "description": "Premium quality Umbrella designed for modern lifestyles. High performance meets elegant design in this Swift series.",
    "price": 471,
    "originalPrice": 622,
    "category": "under-499",
    "image": "https://images.unsplash.com/photo-1505740106531-4243f3831c78?auto=format&fit=crop&w=400&q=80",
    "rating": 4.1,
    "reviews": 29,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 4
  },
  {
    "id": "266",
    "name": "Hyper Raincoat 266",
    "description": "Premium quality Raincoat designed for modern lifestyles. High performance meets elegant design in this Hyper series.",
    "price": 1184,
    "originalPrice": 1554,
    "category": "trending",
    "image": "https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=400&q=80",
    "rating": 4.2,
    "reviews": 98,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 37
  },
  {
    "id": "267",
    "name": "Elite Winter Jacket 267",
    "description": "Premium quality Winter Jacket designed for modern lifestyles. High performance meets elegant design in this Elite series.",
    "price": 4831,
    "originalPrice": 5910,
    "category": "premium",
    "image": "https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=400&q=80",
    "rating": 4.5,
    "reviews": 1439,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 46
  },
  {
    "id": "268",
    "name": "Neo Sweater 268",
    "description": "Premium quality Sweater designed for modern lifestyles. High performance meets elegant design in this Neo series.",
    "price": 1205,
    "originalPrice": 1657,
    "category": "trending",
    "image": "https://images.unsplash.com/photo-1491553895911-0055eca6402d?auto=format&fit=crop&w=400&q=80",
    "rating": 4.4,
    "reviews": 208,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 46
  },
  {
    "id": "269",
    "name": "Zen T-Shirt 269",
    "description": "Premium quality T-Shirt designed for modern lifestyles. High performance meets elegant design in this Zen series.",
    "price": 355,
    "originalPrice": 472,
    "category": "under-499",
    "image": "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=400&q=80",
    "rating": 4.2,
    "reviews": 567,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 22
  },
  {
    "id": "270",
    "name": "Zen Jeans 270",
    "description": "Premium quality Jeans designed for modern lifestyles. High performance meets elegant design in this Zen series.",
    "price": 1647,
    "originalPrice": 2255,
    "category": "trending",
    "image": "https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=400&q=80",
    "rating": 4.7,
    "reviews": 616,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 27
  },
  {
    "id": "271",
    "name": "Classic Socks 271",
    "description": "Premium quality Socks designed for modern lifestyles. High performance meets elegant design in this Classic series.",
    "price": 166,
    "originalPrice": 225,
    "category": "under-499",
    "image": "https://images.unsplash.com/photo-1581235720704-06d3acfcb36f?auto=format&fit=crop&w=400&q=80",
    "rating": 4.9,
    "reviews": 889,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 33
  },
  {
    "id": "272",
    "name": "Prime Sneakers 272",
    "description": "Premium quality Sneakers designed for modern lifestyles. High performance meets elegant design in this Prime series.",
    "price": 3345,
    "originalPrice": 4222,
    "category": "premium",
    "image": "https://images.unsplash.com/photo-1564466809058-bf4114d55352?auto=format&fit=crop&w=400&q=80",
    "rating": 4,
    "reviews": 1692,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 34
  },
  {
    "id": "273",
    "name": "Classic Running Shoes 273",
    "description": "Premium quality Running Shoes designed for modern lifestyles. High performance meets elegant design in this Classic series.",
    "price": 3330,
    "originalPrice": 4288,
    "category": "trending",
    "image": "https://images.unsplash.com/photo-1593640408182-31c70c8268f5?auto=format&fit=crop&w=400&q=80",
    "rating": 4,
    "reviews": 897,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 34
  },
  {
    "id": "274",
    "name": "Aero Sandals 274",
    "description": "Premium quality Sandals designed for modern lifestyles. High performance meets elegant design in this Aero series.",
    "price": 430,
    "originalPrice": 497,
    "category": "under-499",
    "image": "https://images.unsplash.com/photo-1507646227500-4d389b0012be?auto=format&fit=crop&w=400&q=80",
    "rating": 5,
    "reviews": 1826,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 50
  },
  {
    "id": "275",
    "name": "Aero Flip Flops 275",
    "description": "Premium quality Flip Flops designed for modern lifestyles. High performance meets elegant design in this Aero series.",
    "price": 208,
    "originalPrice": 258,
    "category": "under-499",
    "image": "https://images.unsplash.com/photo-1620987278429-ab178d6ce542?auto=format&fit=crop&w=400&q=80",
    "rating": 4.9,
    "reviews": 1451,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 30
  },
  {
    "id": "276",
    "name": "Elite Belt 276",
    "description": "Premium quality Belt designed for modern lifestyles. High performance meets elegant design in this Elite series.",
    "price": 319,
    "originalPrice": 438,
    "category": "under-499",
    "image": "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?auto=format&fit=crop&w=400&q=80",
    "rating": 4.1,
    "reviews": 1093,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 22
  },
  {
    "id": "277",
    "name": "Titan Tie 277",
    "description": "Premium quality Tie designed for modern lifestyles. High performance meets elegant design in this Titan series.",
    "price": 291,
    "originalPrice": 378,
    "category": "under-499",
    "image": "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?auto=format&fit=crop&w=400&q=80",
    "rating": 4.7,
    "reviews": 698,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 15
  },
  {
    "id": "278",
    "name": "Pure Scarf 278",
    "description": "Premium quality Scarf designed for modern lifestyles. High performance meets elegant design in this Pure series.",
    "price": 396,
    "originalPrice": 501,
    "category": "under-499",
    "image": "https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&w=400&q=80",
    "rating": 4.6,
    "reviews": 1982,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 3
  },
  {
    "id": "279",
    "name": "Nova Gloves 279",
    "description": "Premium quality Gloves designed for modern lifestyles. High performance meets elegant design in this Nova series.",
    "price": 223,
    "originalPrice": 305,
    "category": "under-499",
    "image": "https://images.unsplash.com/photo-1595341888016-a392ef81b7de?auto=format&fit=crop&w=400&q=80",
    "rating": 4.9,
    "reviews": 1576,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 17
  },
  {
    "id": "280",
    "name": "Elite Hat 280",
    "description": "Premium quality Hat designed for modern lifestyles. High performance meets elegant design in this Elite series.",
    "price": 452,
    "originalPrice": 509,
    "category": "under-499",
    "image": "https://images.unsplash.com/photo-1605810230434-7631ac76ec81?auto=format&fit=crop&w=400&q=80",
    "rating": 4.4,
    "reviews": 1682,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 19
  },
  {
    "id": "281",
    "name": "Nova Cap 281",
    "description": "Premium quality Cap designed for modern lifestyles. High performance meets elegant design in this Nova series.",
    "price": 351,
    "originalPrice": 483,
    "category": "under-499",
    "image": "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=400&q=80",
    "rating": 4.4,
    "reviews": 1690,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 36
  },
  {
    "id": "282",
    "name": "Neo Beanie 282",
    "description": "Premium quality Beanie designed for modern lifestyles. High performance meets elegant design in this Neo series.",
    "price": 246,
    "originalPrice": 338,
    "category": "under-499",
    "image": "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=400&q=80",
    "rating": 4.6,
    "reviews": 671,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 41
  },
  {
    "id": "283",
    "name": "Prime Notebook 283",
    "description": "Premium quality Notebook designed for modern lifestyles. High performance meets elegant design in this Prime series.",
    "price": 131,
    "originalPrice": 148,
    "category": "under-499",
    "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=400&q=80",
    "rating": 4.6,
    "reviews": 1326,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 28
  },
  {
    "id": "284",
    "name": "Modern Pen Set 284",
    "description": "Premium quality Pen Set designed for modern lifestyles. High performance meets elegant design in this Modern series.",
    "price": 218,
    "originalPrice": 270,
    "category": "under-499",
    "image": "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=400&q=80",
    "rating": 4,
    "reviews": 1108,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 26
  },
  {
    "id": "285",
    "name": "Smart Desk Organizer 285",
    "description": "Premium quality Desk Organizer designed for modern lifestyles. High performance meets elegant design in this Smart series.",
    "price": 671,
    "originalPrice": 831,
    "category": "problem-solving",
    "image": "https://images.unsplash.com/photo-1505740106531-4243f3831c78?auto=format&fit=crop&w=400&q=80",
    "rating": 4.2,
    "reviews": 929,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 24
  },
  {
    "id": "286",
    "name": "Titan File Folder 286",
    "description": "Premium quality File Folder designed for modern lifestyles. High performance meets elegant design in this Titan series.",
    "price": 116,
    "originalPrice": 158,
    "category": "under-499",
    "image": "https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=400&q=80",
    "rating": 4.5,
    "reviews": 688,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 23
  },
  {
    "id": "287",
    "name": "Smart Stapler 287",
    "description": "Premium quality Stapler designed for modern lifestyles. High performance meets elegant design in this Smart series.",
    "price": 155,
    "originalPrice": 189,
    "category": "under-499",
    "image": "https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=400&q=80",
    "rating": 4.4,
    "reviews": 1905,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 40
  },
  {
    "id": "288",
    "name": "Pro Calculator 288",
    "description": "Premium quality Calculator designed for modern lifestyles. High performance meets elegant design in this Pro series.",
    "price": 262,
    "originalPrice": 336,
    "category": "under-499",
    "image": "https://images.unsplash.com/photo-1491553895911-0055eca6402d?auto=format&fit=crop&w=400&q=80",
    "rating": 4.9,
    "reviews": 654,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 36
  },
  {
    "id": "289",
    "name": "Smart Flashlight 289",
    "description": "Premium quality Flashlight designed for modern lifestyles. High performance meets elegant design in this Smart series.",
    "price": 527,
    "originalPrice": 645,
    "category": "problem-solving",
    "image": "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=400&q=80",
    "rating": 4.7,
    "reviews": 1475,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 6
  },
  {
    "id": "290",
    "name": "Ultra Tool Kit 290",
    "description": "Premium quality Tool Kit designed for modern lifestyles. High performance meets elegant design in this Ultra series.",
    "price": 2920,
    "originalPrice": 3772,
    "category": "premium",
    "image": "https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=400&q=80",
    "rating": 4.6,
    "reviews": 62,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 12
  },
  {
    "id": "291",
    "name": "Nova Measuring Tape 291",
    "description": "Premium quality Measuring Tape designed for modern lifestyles. High performance meets elegant design in this Nova series.",
    "price": 133,
    "originalPrice": 164,
    "category": "under-499",
    "image": "https://images.unsplash.com/photo-1581235720704-06d3acfcb36f?auto=format&fit=crop&w=400&q=80",
    "rating": 4.5,
    "reviews": 477,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 37
  },
  {
    "id": "292",
    "name": "Smart Hammer 292",
    "description": "Premium quality Hammer designed for modern lifestyles. High performance meets elegant design in this Smart series.",
    "price": 301,
    "originalPrice": 365,
    "category": "under-499",
    "image": "https://images.unsplash.com/photo-1564466809058-bf4114d55352?auto=format&fit=crop&w=400&q=80",
    "rating": 4.9,
    "reviews": 1042,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 2
  },
  {
    "id": "293",
    "name": "Nova Screwdriver Set 293",
    "description": "Premium quality Screwdriver Set designed for modern lifestyles. High performance meets elegant design in this Nova series.",
    "price": 584,
    "originalPrice": 755,
    "category": "problem-solving",
    "image": "https://images.unsplash.com/photo-1593640408182-31c70c8268f5?auto=format&fit=crop&w=400&q=80",
    "rating": 4.1,
    "reviews": 191,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 41
  },
  {
    "id": "294",
    "name": "Titan Wrench 294",
    "description": "Premium quality Wrench designed for modern lifestyles. High performance meets elegant design in this Titan series.",
    "price": 473,
    "originalPrice": 579,
    "category": "under-499",
    "image": "https://images.unsplash.com/photo-1507646227500-4d389b0012be?auto=format&fit=crop&w=400&q=80",
    "rating": 4.1,
    "reviews": 1653,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 50
  },
  {
    "id": "295",
    "name": "Smart Pliers 295",
    "description": "Premium quality Pliers designed for modern lifestyles. High performance meets elegant design in this Smart series.",
    "price": 305,
    "originalPrice": 395,
    "category": "under-499",
    "image": "https://images.unsplash.com/photo-1620987278429-ab178d6ce542?auto=format&fit=crop&w=400&q=80",
    "rating": 4.3,
    "reviews": 836,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 37
  },
  {
    "id": "296",
    "name": "Elite Duct Tape 296",
    "description": "Premium quality Duct Tape designed for modern lifestyles. High performance meets elegant design in this Elite series.",
    "price": 111,
    "originalPrice": 149,
    "category": "under-499",
    "image": "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?auto=format&fit=crop&w=400&q=80",
    "rating": 4.8,
    "reviews": 1797,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 23
  },
  {
    "id": "297",
    "name": "Neo Glue Gun 297",
    "description": "Premium quality Glue Gun designed for modern lifestyles. High performance meets elegant design in this Neo series.",
    "price": 696,
    "originalPrice": 921,
    "category": "problem-solving",
    "image": "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?auto=format&fit=crop&w=400&q=80",
    "rating": 5,
    "reviews": 1736,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 46
  },
  {
    "id": "298",
    "name": "Zen Batteries 298",
    "description": "Premium quality Batteries designed for modern lifestyles. High performance meets elegant design in this Zen series.",
    "price": 234,
    "originalPrice": 326,
    "category": "under-499",
    "image": "https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&w=400&q=80",
    "rating": 4.7,
    "reviews": 245,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 1
  },
  {
    "id": "299",
    "name": "Aero Light Bulbs 299",
    "description": "Premium quality Light Bulbs designed for modern lifestyles. High performance meets elegant design in this Aero series.",
    "price": 151,
    "originalPrice": 188,
    "category": "under-499",
    "image": "https://images.unsplash.com/photo-1595341888016-a392ef81b7de?auto=format&fit=crop&w=400&q=80",
    "rating": 4.3,
    "reviews": 1238,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 35
  },
  {
    "id": "300",
    "name": "Neo Backpack 300",
    "description": "Premium quality Backpack designed for modern lifestyles. High performance meets elegant design in this Neo series.",
    "price": 1237,
    "originalPrice": 1644,
    "category": "trending",
    "image": "https://images.unsplash.com/photo-1605810230434-7631ac76ec81?auto=format&fit=crop&w=400&q=80",
    "rating": 5,
    "reviews": 1690,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 36
  },
  {
    "id": "301",
    "name": "Pro Messenger Bag 301",
    "description": "Premium quality Messenger Bag designed for modern lifestyles. High performance meets elegant design in this Pro series.",
    "price": 2013,
    "originalPrice": 2602,
    "category": "trending",
    "image": "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=400&q=80",
    "rating": 4.2,
    "reviews": 919,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 18
  },
  {
    "id": "302",
    "name": "Neo Handbag 302",
    "description": "Premium quality Handbag designed for modern lifestyles. High performance meets elegant design in this Neo series.",
    "price": 2698,
    "originalPrice": 3023,
    "category": "trending",
    "image": "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=400&q=80",
    "rating": 4.4,
    "reviews": 1977,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 5
  },
  {
    "id": "303",
    "name": "Pro Duffel Bag 303",
    "description": "Premium quality Duffel Bag designed for modern lifestyles. High performance meets elegant design in this Pro series.",
    "price": 1960,
    "originalPrice": 2698,
    "category": "trending",
    "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=400&q=80",
    "rating": 4.7,
    "reviews": 1596,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 31
  },
  {
    "id": "304",
    "name": "Classic Smart Watch 304",
    "description": "Premium quality Smart Watch designed for modern lifestyles. High performance meets elegant design in this Classic series.",
    "price": 4014,
    "originalPrice": 4549,
    "category": "premium",
    "image": "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=400&q=80",
    "rating": 4.4,
    "reviews": 1504,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 38
  },
  {
    "id": "305",
    "name": "Hyper Analog Watch 305",
    "description": "Premium quality Analog Watch designed for modern lifestyles. High performance meets elegant design in this Hyper series.",
    "price": 4049,
    "originalPrice": 5312,
    "category": "premium",
    "image": "https://images.unsplash.com/photo-1505740106531-4243f3831c78?auto=format&fit=crop&w=400&q=80",
    "rating": 4.5,
    "reviews": 579,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 23
  },
  {
    "id": "306",
    "name": "Zen Wireless Earbuds 306",
    "description": "Premium quality Wireless Earbuds designed for modern lifestyles. High performance meets elegant design in this Zen series.",
    "price": 1610,
    "originalPrice": 1783,
    "category": "trending",
    "image": "https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=400&q=80",
    "rating": 4.4,
    "reviews": 701,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 27
  },
  {
    "id": "307",
    "name": "Modern Headphones 307",
    "description": "Premium quality Headphones designed for modern lifestyles. High performance meets elegant design in this Modern series.",
    "price": 3252,
    "originalPrice": 3581,
    "category": "premium",
    "image": "https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=400&q=80",
    "rating": 4.5,
    "reviews": 186,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 11
  },
  {
    "id": "308",
    "name": "Swift LED Desk Lamp 308",
    "description": "Premium quality LED Desk Lamp designed for modern lifestyles. High performance meets elegant design in this Swift series.",
    "price": 912,
    "originalPrice": 1158,
    "category": "problem-solving",
    "image": "https://images.unsplash.com/photo-1491553895911-0055eca6402d?auto=format&fit=crop&w=400&q=80",
    "rating": 4.1,
    "reviews": 1158,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 36
  },
  {
    "id": "309",
    "name": "Hyper Portable Charger 309",
    "description": "Premium quality Portable Charger designed for modern lifestyles. High performance meets elegant design in this Hyper series.",
    "price": 1077,
    "originalPrice": 1331,
    "category": "problem-solving",
    "image": "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=400&q=80",
    "rating": 4.5,
    "reviews": 1380,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 19
  },
  {
    "id": "310",
    "name": "Nova Yoga Mat 310",
    "description": "Premium quality Yoga Mat designed for modern lifestyles. High performance meets elegant design in this Nova series.",
    "price": 370,
    "originalPrice": 504,
    "category": "under-499",
    "image": "https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=400&q=80",
    "rating": 4.3,
    "reviews": 924,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 38
  },
  {
    "id": "311",
    "name": "Prime Water Bottle 311",
    "description": "Premium quality Water Bottle designed for modern lifestyles. High performance meets elegant design in this Prime series.",
    "price": 307,
    "originalPrice": 373,
    "category": "under-499",
    "image": "https://images.unsplash.com/photo-1581235720704-06d3acfcb36f?auto=format&fit=crop&w=400&q=80",
    "rating": 4.1,
    "reviews": 1794,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 47
  },
  {
    "id": "312",
    "name": "Prime Gaming Mouse 312",
    "description": "Premium quality Gaming Mouse designed for modern lifestyles. High performance meets elegant design in this Prime series.",
    "price": 3310,
    "originalPrice": 3750,
    "category": "premium",
    "image": "https://images.unsplash.com/photo-1564466809058-bf4114d55352?auto=format&fit=crop&w=400&q=80",
    "rating": 4.2,
    "reviews": 869,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 6
  },
  {
    "id": "313",
    "name": "Smart Mechanical Keyboard 313",
    "description": "Premium quality Mechanical Keyboard designed for modern lifestyles. High performance meets elegant design in this Smart series.",
    "price": 4775,
    "originalPrice": 6246,
    "category": "premium",
    "image": "https://images.unsplash.com/photo-1593640408182-31c70c8268f5?auto=format&fit=crop&w=400&q=80",
    "rating": 4.1,
    "reviews": 98,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 19
  },
  {
    "id": "314",
    "name": "Swift Smartphone 314",
    "description": "Premium quality Smartphone designed for modern lifestyles. High performance meets elegant design in this Swift series.",
    "price": 52213,
    "originalPrice": 57453,
    "category": "premium",
    "image": "https://images.unsplash.com/photo-1507646227500-4d389b0012be?auto=format&fit=crop&w=400&q=80",
    "rating": 4.7,
    "reviews": 827,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 34
  },
  {
    "id": "315",
    "name": "Prime Laptop 315",
    "description": "Premium quality Laptop designed for modern lifestyles. High performance meets elegant design in this Prime series.",
    "price": 65321,
    "originalPrice": 86985,
    "category": "premium",
    "image": "https://images.unsplash.com/photo-1620987278429-ab178d6ce542?auto=format&fit=crop&w=400&q=80",
    "rating": 4.1,
    "reviews": 1945,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 17
  },
  {
    "id": "316",
    "name": "Titan Hand Gripper 316",
    "description": "Premium quality Hand Gripper designed for modern lifestyles. High performance meets elegant design in this Titan series.",
    "price": 329,
    "originalPrice": 451,
    "category": "under-499",
    "image": "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?auto=format&fit=crop&w=400&q=80",
    "rating": 4.9,
    "reviews": 846,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 2
  },
  {
    "id": "317",
    "name": "Classic Resistance Band 317",
    "description": "Premium quality Resistance Band designed for modern lifestyles. High performance meets elegant design in this Classic series.",
    "price": 516,
    "originalPrice": 665,
    "category": "trending",
    "image": "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?auto=format&fit=crop&w=400&q=80",
    "rating": 4.6,
    "reviews": 1765,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 30
  },
  {
    "id": "318",
    "name": "Smart Dumbbells 318",
    "description": "Premium quality Dumbbells designed for modern lifestyles. High performance meets elegant design in this Smart series.",
    "price": 1778,
    "originalPrice": 2179,
    "category": "trending",
    "image": "https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&w=400&q=80",
    "rating": 4,
    "reviews": 630,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 49
  },
  {
    "id": "319",
    "name": "Nova Sunglasses 319",
    "description": "Premium quality Sunglasses designed for modern lifestyles. High performance meets elegant design in this Nova series.",
    "price": 655,
    "originalPrice": 867,
    "category": "trending",
    "image": "https://images.unsplash.com/photo-1595341888016-a392ef81b7de?auto=format&fit=crop&w=400&q=80",
    "rating": 4.5,
    "reviews": 1665,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 6
  },
  {
    "id": "320",
    "name": "Pure Wallet 320",
    "description": "Premium quality Wallet designed for modern lifestyles. High performance meets elegant design in this Pure series.",
    "price": 338,
    "originalPrice": 452,
    "category": "under-499",
    "image": "https://images.unsplash.com/photo-1605810230434-7631ac76ec81?auto=format&fit=crop&w=400&q=80",
    "rating": 4.2,
    "reviews": 127,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 47
  },
  {
    "id": "321",
    "name": "Zen Phone Case 321",
    "description": "Premium quality Phone Case designed for modern lifestyles. High performance meets elegant design in this Zen series.",
    "price": 207,
    "originalPrice": 239,
    "category": "under-499",
    "image": "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=400&q=80",
    "rating": 4,
    "reviews": 303,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 3
  },
  {
    "id": "322",
    "name": "Classic Laptop Stand 322",
    "description": "Premium quality Laptop Stand designed for modern lifestyles. High performance meets elegant design in this Classic series.",
    "price": 1203,
    "originalPrice": 1530,
    "category": "problem-solving",
    "image": "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=400&q=80",
    "rating": 4.8,
    "reviews": 901,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 16
  },
  {
    "id": "323",
    "name": "Nova Bluetooth Speaker 323",
    "description": "Premium quality Bluetooth Speaker designed for modern lifestyles. High performance meets elegant design in this Nova series.",
    "price": 2339,
    "originalPrice": 3217,
    "category": "trending",
    "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=400&q=80",
    "rating": 4.9,
    "reviews": 778,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 2
  },
  {
    "id": "324",
    "name": "Smart Coffee Maker 324",
    "description": "Premium quality Coffee Maker designed for modern lifestyles. High performance meets elegant design in this Smart series.",
    "price": 5591,
    "originalPrice": 6891,
    "category": "premium",
    "image": "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=400&q=80",
    "rating": 4.3,
    "reviews": 1201,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 10
  },
  {
    "id": "325",
    "name": "Ultra Air Purifier 325",
    "description": "Premium quality Air Purifier designed for modern lifestyles. High performance meets elegant design in this Ultra series.",
    "price": 13776,
    "originalPrice": 18151,
    "category": "premium",
    "image": "https://images.unsplash.com/photo-1505740106531-4243f3831c78?auto=format&fit=crop&w=400&q=80",
    "rating": 4,
    "reviews": 1952,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 16
  },
  {
    "id": "326",
    "name": "Classic Humidifier 326",
    "description": "Premium quality Humidifier designed for modern lifestyles. High performance meets elegant design in this Classic series.",
    "price": 1591,
    "originalPrice": 2125,
    "category": "problem-solving",
    "image": "https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=400&q=80",
    "rating": 4.3,
    "reviews": 620,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 16
  },
  {
    "id": "327",
    "name": "Prime Fitness Tracker 327",
    "description": "Premium quality Fitness Tracker designed for modern lifestyles. High performance meets elegant design in this Prime series.",
    "price": 4138,
    "originalPrice": 4757,
    "category": "trending",
    "image": "https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=400&q=80",
    "rating": 4.3,
    "reviews": 1296,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 48
  },
  {
    "id": "328",
    "name": "Ultra Travel Pillow 328",
    "description": "Premium quality Travel Pillow designed for modern lifestyles. High performance meets elegant design in this Ultra series.",
    "price": 572,
    "originalPrice": 763,
    "category": "under-499",
    "image": "https://images.unsplash.com/photo-1491553895911-0055eca6402d?auto=format&fit=crop&w=400&q=80",
    "rating": 4.7,
    "reviews": 1945,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 25
  },
  {
    "id": "329",
    "name": "Zen Electric Shaver 329",
    "description": "Premium quality Electric Shaver designed for modern lifestyles. High performance meets elegant design in this Zen series.",
    "price": 2998,
    "originalPrice": 4030,
    "category": "problem-solving",
    "image": "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=400&q=80",
    "rating": 4.2,
    "reviews": 1114,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 39
  },
  {
    "id": "330",
    "name": "Prime Action Camera 330",
    "description": "Premium quality Action Camera designed for modern lifestyles. High performance meets elegant design in this Prime series.",
    "price": 22767,
    "originalPrice": 28709,
    "category": "premium",
    "image": "https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=400&q=80",
    "rating": 4.6,
    "reviews": 1100,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 26
  },
  {
    "id": "331",
    "name": "Pure Drone 331",
    "description": "Premium quality Drone designed for modern lifestyles. High performance meets elegant design in this Pure series.",
    "price": 42221,
    "originalPrice": 47737,
    "category": "premium",
    "image": "https://images.unsplash.com/photo-1581235720704-06d3acfcb36f?auto=format&fit=crop&w=400&q=80",
    "rating": 4.6,
    "reviews": 759,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 41
  },
  {
    "id": "332",
    "name": "Classic Monitor 332",
    "description": "Premium quality Monitor designed for modern lifestyles. High performance meets elegant design in this Classic series.",
    "price": 15464,
    "originalPrice": 21045,
    "category": "premium",
    "image": "https://images.unsplash.com/photo-1564466809058-bf4114d55352?auto=format&fit=crop&w=400&q=80",
    "rating": 4.8,
    "reviews": 1266,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 43
  },
  {
    "id": "333",
    "name": "Pure Office Chair 333",
    "description": "Premium quality Office Chair designed for modern lifestyles. High performance meets elegant design in this Pure series.",
    "price": 12736,
    "originalPrice": 16585,
    "category": "premium",
    "image": "https://images.unsplash.com/photo-1593640408182-31c70c8268f5?auto=format&fit=crop&w=400&q=80",
    "rating": 4.6,
    "reviews": 250,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 40
  },
  {
    "id": "334",
    "name": "Smart Standing Desk 334",
    "description": "Premium quality Standing Desk designed for modern lifestyles. High performance meets elegant design in this Smart series.",
    "price": 29384,
    "originalPrice": 40633,
    "category": "premium",
    "image": "https://images.unsplash.com/photo-1507646227500-4d389b0012be?auto=format&fit=crop&w=400&q=80",
    "rating": 4,
    "reviews": 246,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 48
  },
  {
    "id": "335",
    "name": "Pro Coffee Beans 335",
    "description": "Premium quality Coffee Beans designed for modern lifestyles. High performance meets elegant design in this Pro series.",
    "price": 389,
    "originalPrice": 498,
    "category": "under-499",
    "image": "https://images.unsplash.com/photo-1620987278429-ab178d6ce542?auto=format&fit=crop&w=400&q=80",
    "rating": 4.1,
    "reviews": 1624,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 29
  },
  {
    "id": "336",
    "name": "Classic Electric Kettle 336",
    "description": "Premium quality Electric Kettle designed for modern lifestyles. High performance meets elegant design in this Classic series.",
    "price": 1238,
    "originalPrice": 1395,
    "category": "problem-solving",
    "image": "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?auto=format&fit=crop&w=400&q=80",
    "rating": 4.3,
    "reviews": 366,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 48
  },
  {
    "id": "337",
    "name": "Ultra Air Fryer 337",
    "description": "Premium quality Air Fryer designed for modern lifestyles. High performance meets elegant design in this Ultra series.",
    "price": 7081,
    "originalPrice": 9785,
    "category": "premium",
    "image": "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?auto=format&fit=crop&w=400&q=80",
    "rating": 4.2,
    "reviews": 132,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 23
  },
  {
    "id": "338",
    "name": "Classic Rice Cooker 338",
    "description": "Premium quality Rice Cooker designed for modern lifestyles. High performance meets elegant design in this Classic series.",
    "price": 3600,
    "originalPrice": 4731,
    "category": "problem-solving",
    "image": "https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&w=400&q=80",
    "rating": 4.9,
    "reviews": 188,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 22
  },
  {
    "id": "339",
    "name": "Aero Yoga Block 339",
    "description": "Premium quality Yoga Block designed for modern lifestyles. High performance meets elegant design in this Aero series.",
    "price": 240,
    "originalPrice": 330,
    "category": "under-499",
    "image": "https://images.unsplash.com/photo-1595341888016-a392ef81b7de?auto=format&fit=crop&w=400&q=80",
    "rating": 4.2,
    "reviews": 1852,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 29
  },
  {
    "id": "340",
    "name": "Classic Foam Roller 340",
    "description": "Premium quality Foam Roller designed for modern lifestyles. High performance meets elegant design in this Classic series.",
    "price": 806,
    "originalPrice": 1030,
    "category": "problem-solving",
    "image": "https://images.unsplash.com/photo-1605810230434-7631ac76ec81?auto=format&fit=crop&w=400&q=80",
    "rating": 4.2,
    "reviews": 817,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 24
  },
  {
    "id": "341",
    "name": "Nova Massage Gun 341",
    "description": "Premium quality Massage Gun designed for modern lifestyles. High performance meets elegant design in this Nova series.",
    "price": 4507,
    "originalPrice": 5262,
    "category": "premium",
    "image": "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=400&q=80",
    "rating": 4.2,
    "reviews": 7,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 50
  },
  {
    "id": "342",
    "name": "Aero Electric Toothbrush 342",
    "description": "Premium quality Electric Toothbrush designed for modern lifestyles. High performance meets elegant design in this Aero series.",
    "price": 1735,
    "originalPrice": 1958,
    "category": "problem-solving",
    "image": "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=400&q=80",
    "rating": 4,
    "reviews": 1210,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 2
  },
  {
    "id": "343",
    "name": "Prime Hair Dryer 343",
    "description": "Premium quality Hair Dryer designed for modern lifestyles. High performance meets elegant design in this Prime series.",
    "price": 1585,
    "originalPrice": 1847,
    "category": "trending",
    "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=400&q=80",
    "rating": 4.7,
    "reviews": 70,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 15
  },
  {
    "id": "344",
    "name": "Prime Straightener 344",
    "description": "Premium quality Straightener designed for modern lifestyles. High performance meets elegant design in this Prime series.",
    "price": 2309,
    "originalPrice": 3173,
    "category": "trending",
    "image": "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=400&q=80",
    "rating": 4.4,
    "reviews": 1574,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 40
  },
  {
    "id": "345",
    "name": "Modern Shaving Kit 345",
    "description": "Premium quality Shaving Kit designed for modern lifestyles. High performance meets elegant design in this Modern series.",
    "price": 364,
    "originalPrice": 501,
    "category": "under-499",
    "image": "https://images.unsplash.com/photo-1505740106531-4243f3831c78?auto=format&fit=crop&w=400&q=80",
    "rating": 5,
    "reviews": 1061,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 38
  },
  {
    "id": "346",
    "name": "Ultra Perfume 346",
    "description": "Premium quality Perfume designed for modern lifestyles. High performance meets elegant design in this Ultra series.",
    "price": 4087,
    "originalPrice": 5185,
    "category": "premium",
    "image": "https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=400&q=80",
    "rating": 4.2,
    "reviews": 1782,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 13
  },
  {
    "id": "347",
    "name": "Elite Skincare Set 347",
    "description": "Premium quality Skincare Set designed for modern lifestyles. High performance meets elegant design in this Elite series.",
    "price": 1396,
    "originalPrice": 1596,
    "category": "trending",
    "image": "https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=400&q=80",
    "rating": 4.8,
    "reviews": 1224,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 32
  },
  {
    "id": "348",
    "name": "Pro Sunscreen 348",
    "description": "Premium quality Sunscreen designed for modern lifestyles. High performance meets elegant design in this Pro series.",
    "price": 337,
    "originalPrice": 465,
    "category": "under-499",
    "image": "https://images.unsplash.com/photo-1491553895911-0055eca6402d?auto=format&fit=crop&w=400&q=80",
    "rating": 4.7,
    "reviews": 292,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 44
  },
  {
    "id": "349",
    "name": "Swift Lip Balm 349",
    "description": "Premium quality Lip Balm designed for modern lifestyles. High performance meets elegant design in this Swift series.",
    "price": 144,
    "originalPrice": 166,
    "category": "under-499",
    "image": "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=400&q=80",
    "rating": 4.5,
    "reviews": 1487,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 16
  },
  {
    "id": "350",
    "name": "Pro Shampoo 350",
    "description": "Premium quality Shampoo designed for modern lifestyles. High performance meets elegant design in this Pro series.",
    "price": 216,
    "originalPrice": 286,
    "category": "under-499",
    "image": "https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=400&q=80",
    "rating": 4.9,
    "reviews": 1038,
    "benefits": [
      "Premium Build",
      "High Efficiency",
      "Sleek Design"
    ],
    "stock": 14
  }
];
