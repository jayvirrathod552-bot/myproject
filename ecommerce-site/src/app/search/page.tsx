import AISearch from '@/components/AISearch';

export default function SearchPage() {
  return (
    <div style={{ padding: '60px 0' }}>
      <div className="container">
        <h1 style={{ textAlign: 'center', marginBottom: '1rem' }}>Smart AI Search</h1>
        <p style={{ textAlign: 'center', opacity: 0.6, marginBottom: '3rem' }}>
          Ask natural questions like {"\""}show me cool tech tools{"\""} or {"\""}what are the trending gadgets?{"\""}.
        </p>
        <AISearch />
      </div>
    </div>
  );
}
