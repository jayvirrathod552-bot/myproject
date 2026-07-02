import ProductCard from './ProductCard';
import { Product } from '@/lib/products';

export default function ProductGrid({ products }: { products: Product[] }) {
  return (
    <div style={{ 
      display: 'grid', 
      gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', 
      gap: '2rem',
      padding: '2rem 0'
    }}>
      {products.map(product => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
