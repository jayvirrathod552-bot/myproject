export const dynamic = 'force-dynamic';
import { prisma } from '@/lib/db';
import { products as localCatalog } from '@/lib/products';
import ProductGrid from '@/components/ProductGrid';

export default async function ProblemSolvingPage() {
  let filteredProducts = [];
  try {
    filteredProducts = await prisma.product.findMany({
      where: { category: 'problem-solving' }
    });
  } catch (error) {
    console.warn('Database query failed, falling back to local catalog:', error);
    filteredProducts = localCatalog.filter(p => p.category === 'problem-solving');
  }

  const formattedProducts = JSON.parse(JSON.stringify(filteredProducts));

  return (
    <div className="animate-fade" style={{ padding: '40px 5%' }}>
      <div className="container">
        <header style={{ marginBottom: '2rem' }}>
          <h1 style={{ fontSize: '2.5rem' }}>Problem Solvers</h1>
          <p style={{ opacity: 0.7 }}>Smart products that make your life easier every day.</p>
        </header>

        <ProductGrid products={formattedProducts} />
      </div>
    </div>
  );
}
