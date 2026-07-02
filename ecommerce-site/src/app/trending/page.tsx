export const dynamic = 'force-dynamic';
import { prisma } from '@/lib/db';
import { products as localCatalog } from '@/lib/products';
import ProductGrid from '@/components/ProductGrid';

export default async function TrendingPage() {
  let trendingProducts = [];
  try {
    trendingProducts = await prisma.product.findMany({
      where: { category: 'trending' }
    });
  } catch (error) {
    console.warn('Database query failed, falling back to local catalog:', error);
    trendingProducts = localCatalog.filter(p => p.category === 'trending');
  }

  const formattedProducts = JSON.parse(JSON.stringify(trendingProducts));

  return (
    <div className="animate-fade" style={{ padding: '40px 5%' }}>
      <div className="container">
        <header style={{ marginBottom: '2rem' }}>
          <h1 style={{ fontSize: '2.5rem' }}>Trending Now</h1>
          <p style={{ opacity: 0.7 }}>The most viral and innovative products of 2026.</p>
        </header>

        <ProductGrid products={formattedProducts} />
      </div>
    </div>
  );
}
