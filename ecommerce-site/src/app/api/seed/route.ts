import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { products } from '@/lib/products';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const force = searchParams.get('force') === 'true';

    // Check if products already exist in PostgreSQL using Prisma
    const count = await prisma.product.count();

    if (count > 0 && !force) {
      return NextResponse.json({
        message: `Database already seeded with ${count} products. Use ?force=true to re-seed.`,
      });
    }

    if (force) {
      // Clear all items that depend on products first, or cascade handles it
      await prisma.cartItem.deleteMany({});
      await prisma.wishlistItem.deleteMany({});
      await prisma.inventoryAlert.deleteMany({});
      await prisma.product.deleteMany({});
      console.log('Cleared existing products from database.');
    }

    // Format and enrich products with rich specs, pros, cons, and tags
    const formattedProducts = products.map((prod) => {
      // Generate some default specs based on product details if not present
      const specs: Record<string, string> = {
        "Brand": "DROPSHIP Elite",
        "Category": prod.category.toUpperCase().replace('-', ' '),
        "Availability": prod.stock > 0 ? "In Stock" : "Out of Stock",
        "Warranty": "1 Year Replacement Warranty"
      };

      if (prod.category === 'trending') {
        specs["Popularity Rank"] = "#1 Viral Trend";
      } else if (prod.category === 'under-499') {
        specs["Price Class"] = "Budget Friendly";
      } else if (prod.category === 'problem-solving') {
        specs["Functionality"] = "Problem Solver Utility";
      }

      // Generate default pros and cons if missing
      const pros = [
        "Highly rated by customers in India",
        "Excellent price-to-performance ratio",
        "Durable premium build and aesthetics"
      ];
      
      const cons = [
        "Frequently sells out due to high demand",
        "Color variants subject to stock availability"
      ];

      // Generate default tags
      const tags = [
        `#${prod.category}`,
        `#${prod.name.split(' ')[0].toLowerCase()}`,
        "#viral"
      ];

      return {
        id: prod.id,
        name: prod.name,
        description: prod.description,
        price: prod.price,
        originalPrice: prod.originalPrice || prod.price,
        category: prod.category,
        image: prod.image,
        rating: prod.rating,
        reviews: prod.reviews,
        stock: prod.stock,
        benefits: prod.benefits,
        specs: specs,
        pros: pros,
        cons: cons,
        tags: tags
      };
    });

    // Bulk insert using Prisma
    await prisma.product.createMany({
      data: formattedProducts,
      skipDuplicates: true
    });

    return NextResponse.json({
      success: true,
      message: `Successfully seeded ${formattedProducts.length} products to PostgreSQL database via Prisma!`,
    });

  } catch (error: unknown) {
    const errMsg = error instanceof Error ? error.message : String(error);
    console.error('Seeding error:', error);
    return NextResponse.json({ message: errMsg || 'Internal Server Error' }, { status: 500 });
  }
}
