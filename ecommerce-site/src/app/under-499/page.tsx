export const dynamic = 'force-dynamic';
import { prisma } from '@/lib/db';
import { products as localCatalog } from '@/lib/products';
import ProductGrid from '@/components/ProductGrid';

export default async function Under499Page() {
  let filteredProducts = [];
  try {
    filteredProducts = await prisma.product.findMany({
      where: {
        OR: [
          { category: 'under-499' },
          { price: { lt: 500 } }
        ]
      }
    });
  } catch (error) {
    console.warn('Database query failed, falling back to local catalog:', error);
    filteredProducts = localCatalog.filter(p => p.category === 'under-499' || p.price < 500);
  }

  const formattedProducts = JSON.parse(JSON.stringify(filteredProducts));

  return (
    <div className="animate-fade" style={{ padding: '40px 5%' }}>
      <div className="container">
        <header style={{ marginBottom: '2rem' }}>
          <h1 style={{ fontSize: '2.5rem' }}>Pocket Friendly</h1>
          <p style={{ opacity: 0.7 }}>Everything is under ₹499. Quality meets affordability.</p>
        </header>

        <ProductGrid products={formattedProducts} />
      </div>
    </div>
  );
}
