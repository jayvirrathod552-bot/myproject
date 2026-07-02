import { NextResponse } from 'next/server';
import { GoogleGenerativeAI } from "@google/generative-ai";
import { prisma } from '@/lib/db';

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const productId = searchParams.get('productId');

    if (!productId) {
      return NextResponse.json({ message: 'Product ID is required' }, { status: 400 });
    }

    // Fetch product details
    const product = await prisma.product.findUnique({
      where: { id: productId }
    });
    
    // Fetch real reviews
    const reviews = await prisma.review.findMany({
      where: { productId }
    });

    if (!process.env.GEMINI_API_KEY) {
      return NextResponse.json({ 
        summary: "API Key missing! Please add GEMINI_API_KEY to your .env.local file to activate AI Review Summaries." 
      }, { status: 401 });
    }

    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

    let prompt = "";
    if (reviews.length > 0) {
      const serializedReviews = reviews.map((r, i) => `Review ${i + 1} (${r.rating} stars): "${r.comment}"`).join('\n');
      prompt = `You are an AI assistant for DROPSHIP, a premium eCommerce site. 
      Here are the customer reviews for the product "${product?.name || 'Smart Gadget'}":
      
      ${serializedReviews}
      
      Write a concise, premium, and structured summary (150-200 words max) of what customers love (Pros) and any minor criticisms (Cons). Use bullet points and appropriate emojis for a sleek modern UI design. Make it sound professional and helpful.`;
    } else {
      // If no customer reviews are written yet, we can create a smart "Predictive AI Review Summary" based on product description and benefits
      prompt = `You are an AI assistant for DROPSHIP, a premium eCommerce site. 
      This product "${product?.name || 'Smart Gadget'}" has no customer reviews yet, but we want to present a predictive, intelligent AI product insights summary based on its description and benefits:
      
      Product Description: "${product?.description || 'No description available'}"
      Benefits: ${JSON.stringify(product?.benefits || [])}
      
      Write a beautiful, concise, and structured predictive summary (150-200 words max) detailing what highlights are expected to stand out based on specifications (Pros), and what limitations might exist (e.g. requires charging, limited color variants) (Cons). Use bullet points and professional formatting. Do not sound like a template; make it authentic.`;
    }

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const summary = response.text();

    return NextResponse.json({ success: true, summary });

  } catch (error: unknown) {
    const errMsg = error instanceof Error ? error.message : String(error);
    console.error('AI Summarization Error:', error);
    return NextResponse.json({ message: errMsg || 'Internal Server Error' }, { status: 500 });
  }
}
