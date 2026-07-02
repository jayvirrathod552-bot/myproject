export const dynamic = 'force-dynamic';
import { prisma } from '@/lib/db';
import { products as localCatalog } from '@/lib/products';
import ProductGrid from '@/components/ProductGrid';

interface CategoryPageProps {
  params: Promise<{ slug: string }>;
}

const categoryKeywords: Record<string, string[]> = {
  appliances: ["conditioner", "refrigerator", "microwave", "washing", "purifier", "humidifier", "kettle", "fryer", "cooker", "toothbrush", "shaver", "dryer", "straightener", "vacuum"],
  fashion: ["sunglasses", "wallet", "t-shirt", "jeans", "sneakers", "shoes", "sandals", "flops", "belt", "tie", "scarf", "gloves", "hat", "cap", "beanie", "sweater", "jacket", "handbag", "bag", "decor", "cushion", "figurine", "storage", "lighting"],
  tech: ["watch", "earbuds", "headphones", "mouse", "keyboard", "phone", "laptop", "speaker", "camera", "drone", "monitor", "charger", "gadget"],
  fitness: ["yoga", "bottle", "gripper", "band", "dumbbell", "tracker", "block", "roller", "massage", "sports", "active"],
  kitchen: ["coffee", "kettle", "fryer", "cooker", "bottle", "blender", "scale"],
  workspace: ["lamp", "stand", "monitor", "chair", "desk", "notebook", "pen", "organizer", "file", "stapler", "calculator", "keyboard", "mouse"],
  watches: ["watch"],
  gaming: ["mouse", "keyboard", "monitor", "headphones", "gaming", "console", "headset", "controller"],
  audio: ["earbuds", "headphones", "speaker", "soundbar", "audio"],
  sustainable: ["solar", "bottle", "pot", "watering", "garden", "bamboo", "organic", "eco"],
  pets: ["feeder", "collar", "camera", "carrier", "pet", "dog", "cat"],
  security: ["lock", "doorbell", "camera", "sensor", "flashlight", "safe"],
  beauty: ["shaver", "dryer", "straightener", "shaving", "perfume", "skincare", "sunscreen", "balm", "shampoo", "conditioner", "wash", "beauty", "grooming"],
  travel: ["backpack", "bag", "charger", "pillow", "umbrella", "raincoat", "jacket", "travel", "power bank"],
  health: ["purifier", "humidifier", "tracker", "massage", "massager", "health", "wellness", "oximeter"],
  auto: ["dash", "vacuum", "bluetooth", "organizer", "flashlight", "tool", "tape", "hammer", "screwdriver", "wrench", "pliers"],
  kids: ["toy", "notebook", "pen", "calculator", "stem", "tablet", "robot", "pad"],
  mystery: ["elite", "pro", "smart", "ultra", "neo", "pure", "titan", "aero", "hyper", "zen", "modern", "prime", "swift", "nova"]
};

const categoryNames: Record<string, string> = {
  appliances: "Appliances for Home",
  fashion: "Revamp Your Style",
  tech: "Tech Essentials",
  fitness: "Fitness & Outdoors",
  kitchen: "Kitchen Innovation",
  workspace: "Workspace Upgrades",
  watches: "Luxury Watches",
  gaming: "Gaming Paradise",
  audio: "Audio Experience",
  sustainable: "Sustainable Living",
  pets: "Pet Care Smart Tech",
  security: "Home Security",
  beauty: "Beauty & Grooming",
  travel: "Travel Essentials",
  health: "Health & Wellness",
  auto: "Auto Gadgets",
  kids: "Kids Smart Toys",
  mystery: "Mystery Box Gadgets"
};

export default async function CategorySlugPage({ params }: CategoryPageProps) {
  const { slug } = await params;

  let products = [];
  const title = categoryNames[slug] || (slug.charAt(0).toUpperCase() + slug.slice(1).replace('-', ' '));

  try {
    if (slug === 'premium' || slug === 'trending' || slug === 'under-499' || slug === 'problem-solving') {
      if (slug === 'under-499') {
        products = await prisma.product.findMany({
          where: {
            OR: [
              { category: 'under-499' },
              { price: { lt: 500 } }
            ]
          }
        });
      } else if (slug === 'premium') {
        products = await prisma.product.findMany({
          where: {
            OR: [
              { category: 'premium' },
              { price: { gt: 2000 } }
            ]
          }
        });
      } else {
        products = await prisma.product.findMany({
          where: { category: slug }
        });
      }
    } else {
      const keywords = categoryKeywords[slug] || [slug];
      products = await prisma.product.findMany({
        where: {
          OR: keywords.flatMap(kw => [
            { name: { contains: kw, mode: 'insensitive' } },
            { description: { contains: kw, mode: 'insensitive' } }
          ])
        },
        take: 40
      });
    }

    // If no products matched, show general collection
    if (products.length === 0) {
      products = await prisma.product.findMany({
        take: 8
      });
    }
  } catch (error) {
    console.warn('Database query failed, falling back to local catalog:', error);
    if (slug === 'premium' || slug === 'trending' || slug === 'under-499' || slug === 'problem-solving') {
      if (slug === 'under-499') {
        products = localCatalog.filter(p => p.category === 'under-499' || p.price < 500);
      } else if (slug === 'premium') {
        products = localCatalog.filter(p => p.category === 'premium' || p.price > 2000);
      } else {
        products = localCatalog.filter(p => p.category === slug);
      }
    } else {
      const keywords = categoryKeywords[slug] || [slug];
      products = localCatalog.filter(p => 
        keywords.some(kw => 
          p.name.toLowerCase().includes(kw.toLowerCase()) || 
          p.description.toLowerCase().includes(kw.toLowerCase())
        )
      ).slice(0, 40);
    }

    if (products.length === 0) {
      products = localCatalog.slice(0, 8);
    }
  }

  const formattedProducts = JSON.parse(JSON.stringify(products));

  return (
    <div className="animate-fade" style={{ padding: '40px 5%' }}>
      <div className="container">
        <header style={{ marginBottom: '2rem' }}>
          <h1 style={{ fontSize: '2.5rem' }}>{title}</h1>
          <p style={{ opacity: 0.7 }}>Discover premium curated innovative products for {title.toLowerCase()}.</p>
        </header>

        <ProductGrid products={formattedProducts} />
      </div>
    </div>
  );
}
