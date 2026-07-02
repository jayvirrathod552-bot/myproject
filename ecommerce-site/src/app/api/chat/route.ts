import { NextResponse } from 'next/server';
import { GoogleGenerativeAI } from "@google/generative-ai";
import { products } from '@/lib/products';

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");

export async function POST(req: Request) {
  try {
    const { messages } = await req.json();
    
    if (!process.env.GEMINI_API_KEY) {
      return NextResponse.json({ text: "API Key missing! Please add GEMINI_API_KEY to your .env.local file." }, { status: 401 });
    }

    interface GeminiMessage {
      role: 'user' | 'model';
      parts: { text: string }[];
    }

    // Clean and validate messages for Gemini
    const cleanedMessages: GeminiMessage[] = messages
      .filter((m: { role: string; content: string }) => m.role !== 'system')
      .map((m: { role: string; content: string }) => ({
        role: (m.role === 'user' ? 'user' : 'model') as 'user' | 'model',
        parts: [{ text: m.content }]
      }));

    while (cleanedMessages.length > 0 && cleanedMessages[0].role !== 'user') {
      cleanedMessages.shift();
    }

    if (cleanedMessages.length === 0) {
      return NextResponse.json({ text: "Hello! I am your DROPSHIP AI. How can I help you find the perfect product today? 🛍️" });
    }

    const lastMessage = cleanedMessages[cleanedMessages.length - 1];
    const lastUserQuery = lastMessage.parts[0].text;

    // --- Simple RAG product lookup ---
    // Extract keywords from user query
    const searchTokens = lastUserQuery
      .toLowerCase()
      .replace(/[^\w\s]/g, '')
      .split(/\s+/)
      .filter(t => t.length > 2);
    
    let matchedProducts = products.filter(p => {
      const searchStr = `${p.name} ${p.description} ${p.category} ${p.benefits.join(' ')}`.toLowerCase();
      return searchTokens.some(token => searchStr.includes(token));
    }).slice(0, 12); // Limit to top 12 matches

    // Fallback to top trending/popular products if no specific search hits
    if (matchedProducts.length === 0) {
      matchedProducts = products.filter(p => p.category === 'trending').slice(0, 8);
    }

    const serializedProducts = matchedProducts.map(p => 
      `- Product: ${p.name} | Price: ₹${p.price} | ID: ${p.id} | Link: /product/${p.id} | Description: ${p.description.substring(0, 120)}...`
    ).join('\n');

    const systemInstruction = `You are a helpful eCommerce AI assistant for DROPSHIP, a premium AI-powered eCommerce platform in India. You help users find gadgets, fashion, and problem-solving products.
Keep responses concise, premium, and friendly. Use emojis for a premium feel.

CRITICAL PRODUCT RECOMMENDATION RULES:
1. Whenever recommending or mentioning a product that matches the user's inquiry, you MUST recommend EXACTLY from the matching products in our database listed below.
2. ALWAYS format recommendations as clickable Markdown links, specifically: \`[Product Name](/product/id)\`.
3. Example: "I highly recommend checking out our [Titan Smart Watch Pro](/product/4) which features blood oxygen monitoring."
4. Do NOT hallucinate products that are not in our list. If a product is not listed, you can say we don't have it in stock but suggest similar in-stock alternatives.

HERE ARE THE IN-STOCK DATABASE PRODUCTS MATCHING USER INTEREST (RECOMMEND FROM THESE):
${serializedProducts}`;

    const model = genAI.getGenerativeModel({ 
      // Using the most stable alias for free tier
      model: "gemini-flash-latest",
      systemInstruction: systemInstruction
    });

    const history: GeminiMessage[] = [];
    let lastRole = '';
    const historySource = cleanedMessages.slice(0, -1);
    for (const msg of historySource) {
      if (msg.role !== lastRole) {
        history.push(msg);
        lastRole = msg.role;
      }
    }
    
    const chat = model.startChat({
      history: history,
    });

    const result = await chat.sendMessage(lastMessage.parts[0].text);
    const response = await result.response;
    const text = response.text();

    return NextResponse.json({ text: text });
  } catch (error: unknown) {
    const err = error as { status?: number; message?: string };
    console.error('Chat API Error:', err);
    
    if (err.status === 429) {
      return NextResponse.json({ 
        text: "I'm currently warming up my AI brain (Google Free Tier limit). While I wait for my quota to reset, how about you check out our Trending Gadgets? 🚀" 
      });
    }
    
    return NextResponse.json({ 
      text: "I'm having a little trouble connecting. Please check your internet or refresh the page! 🤖" 
    }, { status: 500 });
  }
}
