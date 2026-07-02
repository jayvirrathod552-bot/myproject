export const dynamic = 'force-dynamic';
import { prisma } from '@/lib/db';
import { products as localCatalog } from '@/lib/products';
import ProductGrid from '@/components/ProductGrid';

export default async function PremiumPage() {
  let filteredProducts = [];
  try {
    filteredProducts = await prisma.product.findMany({
      where: {
        OR: [
          { category: 'premium' },
          { price: { gt: 2000 } }
        ]
      }
    });
  } catch (error) {
    console.warn('Database query failed, falling back to local catalog:', error);
    filteredProducts = localCatalog.filter(p => p.category === 'premium' || p.price > 2000);
  }

  const formattedProducts = JSON.parse(JSON.stringify(filteredProducts));

  return (
    <div className="animate-fade" style={{ padding: '40px 5%' }}>
      <div className="container">
        <header style={{ marginBottom: '2rem' }}>
          <h1 style={{ fontSize: '2.5rem' }}>Premium Selection</h1>
          <p style={{ opacity: 0.7 }}>Luxury meets innovation. High-end products for the discerning buyer.</p>
        </header>

        <ProductGrid products={formattedProducts} />
      </div>
    </div>
  );
}
