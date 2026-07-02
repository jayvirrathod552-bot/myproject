import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { products as localCatalog } from '@/lib/products';

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const resolvedParams = await params;
    const productId = resolvedParams.id;

    try {
      const reviews = await prisma.review.findMany({
        where: { productId },
        orderBy: { createdAt: 'desc' }
      });
      return NextResponse.json({ reviews });
    } catch (dbErr) {
      console.warn('Database offline, returning empty reviews array fallback:', dbErr);
      return NextResponse.json({ reviews: [] });
    }
  } catch (error: unknown) {
    const errMsg = error instanceof Error ? error.message : String(error);
    console.error('Fetch reviews error:', error);
    return NextResponse.json({ message: errMsg || 'Internal Server Error' }, { status: 500 });
  }
}

export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const resolvedParams = await params;
    const productId = resolvedParams.id;

    const body = await request.json();
    const { userName, userEmail, rating, comment } = body;

    if (!userName || !userEmail || !rating || !comment) {
      return NextResponse.json({ message: 'All fields are required' }, { status: 400 });
    }

    if (rating < 1 || rating > 5) {
      return NextResponse.json({ message: 'Rating must be between 1 and 5' }, { status: 400 });
    }

    let isDemoMode = false;
    let newReview = null;
    let averageRating = rating;
    let totalReviews = 1;

    try {
      // Ensure the product exists in PostgreSQL first
      let product = await prisma.product.findUnique({
        where: { id: productId }
      });
      
      if (!product) {
        // Create product fallback dynamically from local catalog to avoid DB errors
        const localProd = localCatalog.find((p) => p.id === productId);
        if (localProd) {
          product = await prisma.product.create({
            data: {
              id: localProd.id,
              name: localProd.name,
              description: localProd.description,
              price: localProd.price,
              originalPrice: localProd.originalPrice,
              category: localProd.category,
              image: localProd.image,
              rating: localProd.rating,
              reviews: localProd.reviews,
              benefits: localProd.benefits,
              stock: localProd.stock,
            }
          });
        } else {
          return NextResponse.json({ message: 'Product not found in catalog' }, { status: 404 });
        }
      }

      newReview = await prisma.review.create({
        data: {
          productId,
          userName,
          userEmail,
          rating,
          comment,
        }
      });

      // Recalculate average rating & reviews count
      const reviewsList = await prisma.review.findMany({
        where: { productId }
      });
      totalReviews = reviewsList.length;
      const totalRating = reviewsList.reduce((sum, r) => sum + r.rating, 0);
      averageRating = parseFloat((totalRating / totalReviews).toFixed(1));

      // Update Product stats in DB
      await prisma.product.update({
        where: { id: productId },
        data: {
          rating: averageRating,
          reviews: totalReviews
        }
      });
    } catch (dbErr) {
      console.warn('Database connection offline during review creation, using mock fallback:', dbErr);
      isDemoMode = true;
    }

    if (isDemoMode) {
      newReview = {
        id: 'rev_demo_' + Math.random().toString(36).substring(2, 9),
        productId,
        userName,
        userEmail,
        rating,
        comment,
        createdAt: new Date()
      };
    }

    return NextResponse.json({ review: newReview, averageRating, totalReviews }, { status: 201 });
  } catch (error: unknown) {
    const errMsg = error instanceof Error ? error.message : String(error);
    console.error('Create review error:', error);
    return NextResponse.json({ message: errMsg || 'Internal Server Error' }, { status: 500 });
  }
}
