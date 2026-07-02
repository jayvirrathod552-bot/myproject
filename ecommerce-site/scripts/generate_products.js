import fs from 'fs';

const categories = ["trending", "under-499", "premium", "problem-solving"];

const productVarieties = [
    { type: "Backpack", category: "trending", basePrice: 1200 },
    { type: "Messenger Bag", category: "trending", basePrice: 1800 },
    { type: "Handbag", category: "trending", basePrice: 2500 },
    { type: "Duffel Bag", category: "trending", basePrice: 2200 },
    { type: "Smart Watch", category: "premium", basePrice: 5000 },
    { type: "Analog Watch", category: "premium", basePrice: 4000 },
    { type: "Wireless Earbuds", category: "trending", basePrice: 1500 },
    { type: "Headphones", category: "premium", basePrice: 3500 },
    { type: "LED Desk Lamp", category: "problem-solving", basePrice: 800 },
    { type: "Portable Charger", category: "problem-solving", basePrice: 900 },
    { type: "Yoga Mat", category: "under-499", basePrice: 450 },
    { type: "Water Bottle", category: "under-499", basePrice: 350 },
    { type: "Gaming Mouse", category: "premium", basePrice: 3000 },
    { type: "Mechanical Keyboard", category: "premium", basePrice: 4500 },
    { type: "Smartphone", category: "premium", basePrice: 45000 },
    { type: "Laptop", category: "premium", basePrice: 65000 },
    { type: "Hand Gripper", category: "problem-solving", basePrice: 299 },
    { type: "Resistance Band", category: "trending", basePrice: 599 },
    { type: "Dumbbells", category: "trending", basePrice: 2000 },
    { type: "Sunglasses", category: "trending", basePrice: 800 },
    { type: "Wallet", category: "under-499", basePrice: 400 },
    { type: "Phone Case", category: "under-499", basePrice: 200 },
    { type: "Laptop Stand", category: "problem-solving", basePrice: 1500 },
    { type: "Bluetooth Speaker", category: "trending", basePrice: 2500 },
    { type: "Coffee Maker", category: "premium", basePrice: 6000 },
    { type: "Air Purifier", category: "premium", basePrice: 12000 },
    { type: "Humidifier", category: "problem-solving", basePrice: 1800 },
    { type: "Fitness Tracker", category: "trending", basePrice: 3500 },
    { type: "Travel Pillow", category: "under-499", basePrice: 499 },
    { type: "Electric Shaver", category: "problem-solving", basePrice: 2500 },
    { type: "Action Camera", category: "premium", basePrice: 25000 },
    { type: "Drone", category: "premium", basePrice: 45000 },
    { type: "Monitor", category: "premium", basePrice: 15000 },
    { type: "Office Chair", category: "premium", basePrice: 12000 },
    { type: "Standing Desk", category: "premium", basePrice: 25000 },
    { type: "Coffee Beans", category: "under-499", basePrice: 450 },
    { type: "Electric Kettle", category: "problem-solving", basePrice: 1200 },
    { type: "Air Fryer", category: "premium", basePrice: 8000 },
    { type: "Rice Cooker", category: "problem-solving", basePrice: 3500 },
    { type: "Yoga Block", category: "under-499", basePrice: 300 },
    { type: "Foam Roller", category: "problem-solving", basePrice: 800 },
    { type: "Massage Gun", category: "premium", basePrice: 5000 },
    { type: "Electric Toothbrush", category: "problem-solving", basePrice: 2000 },
    { type: "Hair Dryer", category: "trending", basePrice: 1500 },
    { type: "Straightener", category: "trending", basePrice: 2500 },
    { type: "Shaving Kit", category: "under-499", basePrice: 400 },
    { type: "Perfume", category: "premium", basePrice: 3500 },
    { type: "Skincare Set", category: "trending", basePrice: 1200 },
    { type: "Sunscreen", category: "under-499", basePrice: 350 },
    { type: "Lip Balm", category: "under-499", basePrice: 150 },
    { type: "Shampoo", category: "under-499", basePrice: 250 },
    { type: "Conditioner", category: "under-499", basePrice: 300 },
    { type: "Body Wash", category: "under-499", basePrice: 200 },
    { type: "Face Wash", category: "under-499", basePrice: 180 },
    { type: "Towel Set", category: "trending", basePrice: 800 },
    { type: "Bed Sheets", category: "trending", basePrice: 1500 },
    { type: "Pillow Case", category: "under-499", basePrice: 300 },
    { type: "Curtains", category: "trending", basePrice: 2000 },
    { type: "Rug", category: "premium", basePrice: 5000 },
    { type: "Sofa Cover", category: "problem-solving", basePrice: 1200 },
    { type: "Wall Art", category: "trending", basePrice: 800 },
    { type: "Clock", category: "under-499", basePrice: 400 },
    { type: "Plant Pot", category: "under-499", basePrice: 250 },
    { type: "Watering Can", category: "problem-solving", basePrice: 500 },
    { type: "Garden Tools", category: "problem-solving", basePrice: 1500 },
    { type: "Umbrella", category: "problem-solving", basePrice: 450 },
    { type: "Raincoat", category: "trending", basePrice: 1200 },
    { type: "Winter Jacket", category: "premium", basePrice: 4500 },
    { type: "Sweater", category: "trending", basePrice: 1500 },
    { type: "T-Shirt", category: "under-499", basePrice: 350 },
    { type: "Jeans", category: "trending", basePrice: 1800 },
    { type: "Socks", category: "under-499", basePrice: 150 },
    { type: "Sneakers", category: "premium", basePrice: 4000 },
    { type: "Running Shoes", category: "trending", basePrice: 3000 },
    { type: "Sandals", category: "under-499", basePrice: 450 },
    { type: "Flip Flops", category: "under-499", basePrice: 250 },
    { type: "Belt", category: "under-499", basePrice: 350 },
    { type: "Tie", category: "under-499", basePrice: 300 },
    { type: "Scarf", category: "under-499", basePrice: 400 },
    { type: "Gloves", category: "under-499", basePrice: 250 },
    { type: "Hat", category: "under-499", basePrice: 400 },
    { type: "Cap", category: "under-499", basePrice: 300 },
    { type: "Beanie", category: "under-499", basePrice: 250 },
    { type: "Notebook", category: "under-499", basePrice: 150 },
    { type: "Pen Set", category: "under-499", basePrice: 200 },
    { type: "Desk Organizer", category: "problem-solving", basePrice: 600 },
    { type: "File Folder", category: "under-499", basePrice: 100 },
    { type: "Stapler", category: "under-499", basePrice: 150 },
    { type: "Calculator", category: "under-499", basePrice: 300 },
    { type: "Flashlight", category: "problem-solving", basePrice: 500 },
    { type: "Tool Kit", category: "premium", basePrice: 3500 },
    { type: "Measuring Tape", category: "under-499", basePrice: 150 },
    { type: "Hammer", category: "under-499", basePrice: 300 },
    { type: "Screwdriver Set", category: "problem-solving", basePrice: 600 },
    { type: "Wrench", category: "under-499", basePrice: 400 },
    { type: "Pliers", category: "under-499", basePrice: 350 },
    { type: "Duct Tape", category: "under-499", basePrice: 100 },
    { type: "Glue Gun", category: "problem-solving", basePrice: 800 },
    { type: "Batteries", category: "under-499", basePrice: 200 },
    { type: "Light Bulbs", category: "under-499", basePrice: 150 }
];

const adjectives = ["Elite", "Pro", "Smart", "Ultra", "Neo", "Pure", "Titan", "Aero", "Hyper", "Zen", "Modern", "Classic", "Prime", "Swift", "Nova"];

const products = [];

// Curated keywords for Unsplash to ensure visual variety
const getKeyword = (type) => {
    return type.toLowerCase().replace(/\s+/g, '-');
};

for (let i = 1; i <= 350; i++) {
    const variety = productVarieties[i % productVarieties.length];
    const adj = adjectives[Math.floor(Math.random() * adjectives.length)];
    const name = `${adj} ${variety.type} ${i}`;
    const price = Math.floor(variety.basePrice * (0.8 + Math.random() * 0.4));
    const originalPrice = Math.floor(price * (1.1 + Math.random() * 0.3));
    
    let category = variety.category;
    if (price < 500) category = "under-499";

    // Using Unsplash Source with keywords and a unique ID for variety
    const keyword = getKeyword(variety.type);
    const image = `https://source.unsplash.com/featured/400x400?${keyword}&sig=${i}`;

    products.push({
        id: i.toString(),
        name: name,
        description: `Premium quality ${variety.type} designed for modern lifestyles. High performance meets elegant design in this ${adj} series.`,
        price: price,
        originalPrice: originalPrice,
        category: category,
        image: image,
        rating: parseFloat((4 + Math.random()).toFixed(1)),
        reviews: Math.floor(Math.random() * 2000),
        benefits: ["Premium Build", "High Efficiency", "Sleek Design"],
        stock: Math.floor(Math.random() * 50) + 1
    });
}

const content = `export type Product = {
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

export const products: Product[] = ${JSON.stringify(products, null, 2)};
`;

fs.writeFileSync('src/lib/products.ts', content);
console.log("Successfully generated 350+ RELEVANT and DIVERSE products in products.ts");
