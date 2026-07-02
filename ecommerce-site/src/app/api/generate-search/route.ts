import { NextResponse } from 'next/server';
import { GoogleGenerativeAI } from "@google/generative-ai";
import { getUnsplashImage } from '@/lib/imageUtils';

interface AIProduct {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice: number;
  category: "trending" | "under-499" | "premium" | "problem-solving";
  rating: number;
  reviews: number;
  benefits: string[];
  specs: Record<string, string>;
  pros: string[];
  cons: string[];
  tags: string[];
  stock: number;
  image?: string;
}

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");

export async function POST(req: Request) {
  let query = "";
  try {
    const body = await req.json();
    query = body.query || "";
    
    if (!process.env.GEMINI_API_KEY) {
      return NextResponse.json({ summary: "Gemini API key is not configured.", products: [] }, { status: 401 });
    }

    const model = genAI.getGenerativeModel({ 
      model: "gemini-1.5-flash",
      generationConfig: {
        responseMimeType: "application/json",
      }
    });

    const prompt = `You are an advanced AI Product Recommender and Shopping Assistant for DROPSHIP, a premium AI eCommerce platform. 
    The user is asking a shopping question or searching for something.
    Analyze the user's intent and generate highly relevant product ideas that match their need.
    
    User Query: "${query}"
    
    Format your response as a JSON OBJECT containing two fields:
    1. "summary": A 2-3 sentence smart, friendly, Perplexity-style summary/answer that explains what products are best suited to their query, why, and helpful advice (e.g. "For student productivity, portablity and high battery life are essential. We recommend...").
    2. "products": An array of 3-5 product objects. Each product object MUST follow this schema:
    {
      "id": string (unique, starting with 'ai-'),
      "name": string (catchy, premium product name),
      "description": string (persuasive, high-quality description, max 100 chars),
      "price": number (realistic price in INR e.g. 1500),
      "originalPrice": number (realistic original price, slightly higher than price),
      "category": "trending" | "under-499" | "premium" | "problem-solving",
      "rating": number (between 4.0 and 5.0),
      "reviews": number (between 10 and 2000),
      "benefits": string[] (exactly 3 short benefits),
      "specs": object (a key-value map of 3-4 specifications, e.g. {"Battery Life": "40 Hours", "Water Resistance": "IPX7", "Bluetooth": "v5.3"}),
      "pros": string[] (exactly 3 pros/strengths of this product),
      "cons": string[] (exactly 2 cons/limitations of this product),
      "tags": string[] (exactly 3 trending tags starting with #, e.g. ["#gaming", "#earbuds", "#viral"]),
      "stock": number (between 3 and 45)
    }

    Respond ONLY with the raw JSON object matching the specifications.`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    let content = response.text();
    
    // Clean potential markdown formatting
    if (content.includes('```json')) {
      content = content.split('```json')[1].split('```')[0].trim();
    } else if (content.includes('```')) {
      content = content.split('```')[1].split('```')[0].trim();
    }

    const data = JSON.parse(content);
    
    // Map product images using the reliable Unsplash utility
    const enhancedProducts = (data.products || []).map((p: AIProduct) => ({
      ...p,
      image: getUnsplashImage(p.name, p.category)
    }));

    return NextResponse.json({ 
      summary: data.summary || `Here are some of the best recommendations matching your search for "${query}".`, 
      products: enhancedProducts 
    });
  } catch (error) {
    console.error('Generate Search Error:', error);
    // Fallback products and summary
    const fallbackProducts: AIProduct[] = [
      {
        id: `ai-fallback-${Date.now()}-1`,
        name: `Premium ${query.charAt(0).toUpperCase() + query.slice(1)} Pro`,
        description: `The ultimate AI-generated ${query} designed for maximum performance and style.`,
        price: 2499,
        originalPrice: 3999,
        category: "premium",
        rating: 4.8,
        reviews: 450,
        benefits: ["High Quality Build", "Durable Materials", "Futuristic Design"],
        specs: {
          "Build": "Ergonomic & Light",
          "Material": "Carbon Fiber & Alloy",
          "Warranty": "1 Year Brand Warranty"
        },
        pros: ["Superior premium quality", "Highly durable design", "Advanced performance features"],
        cons: ["Slightly expensive", "Limited color variants"],
        tags: ["#premium", `#${query.replace(/\s+/g, '')}`, "#highlyrated"],
        stock: 15,
        image: getUnsplashImage(`Premium ${query} Pro`, "premium")
      },
      {
        id: `ai-fallback-${Date.now()}-2`,
        name: `Smart ${query.charAt(0).toUpperCase() + query.slice(1)} Essential`,
        description: `A compact and reliable ${query} for your everyday needs. Value for money guaranteed.`,
        price: 449,
        originalPrice: 899,
        category: "under-499",
        rating: 4.5,
        reviews: 320,
        benefits: ["Extremely Portable", "Easy & Simple to Use", "Budget Friendly Price"],
        specs: {
          "Size": "Compact & Pocketable",
          "Weight": "Ultra Lightweight",
          "Power": "Energy Efficient"
        },
        pros: ["Very affordable price", "Compact and easy to carry", "Excellent value for money"],
        cons: ["Basic functionality", "Made of ABS plastic"],
        tags: ["#budgetbuy", "#essential", "#viral"],
        stock: 30,
        image: getUnsplashImage(`Smart ${query} Essential`, "under-499")
      }
    ];

    return NextResponse.json({ 
      summary: `We generated a custom list of intelligent solutions for your search "${query}". These include budget-friendly and premium options tailored for maximum usability.`, 
      products: fallbackProducts 
    }, { status: 200 });
  }
}
