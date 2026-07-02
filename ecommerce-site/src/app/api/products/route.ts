import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { Prisma } from '@prisma/client';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    
    const id = searchParams.get('id');
    const category = searchParams.get('category');
    const query = searchParams.get('query');
    const limit = parseInt(searchParams.get('limit') || '50');

    try {
      // 1. Single product request
      if (id) {
        const product = await prisma.product.findUnique({
          where: { id }
        });
        if (!product) {
          return NextResponse.json({ message: 'Product not found' }, { status: 404 });
        }
        return NextResponse.json({ product });
      }

      // 2. Category request
      if (category) {
        let whereClause: Prisma.ProductWhereInput = { category };
        
        // Special logic for pocket friendly (under 499)
        if (category === 'under-499') {
          whereClause = {
            OR: [
              { category: 'under-499' },
              { price: { lt: 500 } }
            ]
          };
        }
        
        // Special logic for premium
        if (category === 'premium') {
          whereClause = {
            OR: [
              { category: 'premium' },
              { price: { gt: 2000 } }
            ]
          };
        }

        const products = await prisma.product.findMany({
          where: whereClause,
          take: limit
        });
        return NextResponse.json({ products });
      }

      // 3. Simple Search request
      if (query) {
        const products = await prisma.product.findMany({
          where: {
            OR: [
              { name: { contains: query, mode: 'insensitive' } },
              { description: { contains: query, mode: 'insensitive' } },
              { category: { contains: query, mode: 'insensitive' } }
            ]
          },
          take: limit
        });
        
        return NextResponse.json({ products });
      }

      // 4. Default: Return all products
      const products = await prisma.product.findMany({
        take: limit
      });
      return NextResponse.json({ products });

    } catch (dbErr) {
      console.warn('Database offline, running product query fallback to local products library:', dbErr);
      const { products: localCatalog } = require('@/lib/products');
      
      // 1. Single product request
      if (id) {
        const product = localCatalog.find((p: any) => p.id === id);
        if (!product) {
          return NextResponse.json({ message: 'Product not found' }, { status: 404 });
        }
        return NextResponse.json({ product });
      }

      // 2. Category request
      if (category) {
        let filtered = [];
        if (category === 'under-499') {
          filtered = localCatalog.filter((p: any) => p.category === 'under-499' || p.price < 500);
        } else if (category === 'premium') {
          filtered = localCatalog.filter((p: any) => p.category === 'premium' || p.price > 2000);
        } else {
          filtered = localCatalog.filter((p: any) => p.category === category);
        }
        return NextResponse.json({ products: filtered.slice(0, limit) });
      }

      // 3. Simple Search request
      if (query) {
        const q = query.toLowerCase();
        const filtered = localCatalog.filter((p: any) => 
          p.name.toLowerCase().includes(q) || 
          p.description.toLowerCase().includes(q) || 
          p.category.toLowerCase().includes(q)
        );
        return NextResponse.json({ products: filtered.slice(0, limit) });
      }

      // 4. Default: Return all products
      return NextResponse.json({ products: localCatalog.slice(0, limit) });
    }

  } catch (error) {
    console.error('Fetch products error:', error);
    return NextResponse.json({ message: error instanceof Error ? error.message : 'Internal Server Error' }, { status: 500 });
  }
}
