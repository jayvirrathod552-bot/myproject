import Link from 'next/link';
import Image from 'next/image';
import RecentlyViewed from '@/components/RecentlyViewed';
import NewsletterCapture from '@/components/NewsletterCapture';

export default function Home() {
  const categories = [
    {
      title: "Appliances for Home",
      description: "Upgrade your living space with smart, energy-efficient appliances.",
      items: [
        { name: "Air Conditioners", img: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&q=80&w=400" },
        { name: "Refrigerators", img: "https://images.unsplash.com/photo-1601924582970-d24faf1d00d6?auto=format&fit=crop&q=80&w=400" },
        { name: "Microwaves", img: "https://images.unsplash.com/photo-1574269909862-7e1d70bb8078?auto=format&fit=crop&q=80&w=400" },
        { name: "Washing Machines", img: "https://images.unsplash.com/photo-1610557892470-76d747eed024?auto=format&fit=crop&q=80&w=400" }
      ],
      link: "/categories/appliances"
    },
    {
      title: "Revamp Your Style",
      description: "Modern decor and fashion statements for the contemporary individual.",
      items: [
        { name: "Cushion Covers", img: "https://images.unsplash.com/photo-1580301762395-21ce84d00bc6?auto=format&fit=crop&q=80&w=400" },
        { name: "Figurines", img: "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&q=80&w=400" },
        { name: "Home Storage", img: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&q=80&w=400" },
        { name: "Lighting", img: "https://images.unsplash.com/photo-1507413245164-6160d8298b31?auto=format&fit=crop&q=80&w=400" }
      ],
      link: "/categories/fashion"
    },
    {
      title: "Tech Essentials",
      description: "Cutting-edge gadgets and gear to keep you ahead of the curve.",
      items: [
        { name: "Laptops", img: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&q=80&w=400" },
        { name: "Smartphones", img: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&q=80&w=400" },
        { name: "Accessories", img: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=400" },
        { name: "Gaming Gear", img: "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=400" }
      ],
      link: "/categories/tech"
    },
    {
      title: "Deals Under ₹499",
      description: "High value, low price. Essential items at unbeatable rates.",
      items: [
        { name: "Cleaning", img: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&q=80&w=400" },
        { name: "Bathroom", img: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=400" },
        { name: "Tools", img: "https://images.unsplash.com/photo-1581244277943-fe4a9c777189?auto=format&fit=crop&q=80&w=400" },
        { name: "Wallpapers", img: "https://images.unsplash.com/photo-1615529151169-7b1ff50dc7f2?auto=format&fit=crop&q=80&w=400" }
      ],
      link: "/under-499"
    },
    {
      title: "Fitness & Outdoors",
      description: "Stay active and explore the world with our premium sports gear.",
      items: [
        { name: "Yoga Mats", img: "https://images.unsplash.com/photo-1599447421416-3414500d18a5?auto=format&fit=crop&q=80&w=400" },
        { name: "Dumbbells", img: "https://images.unsplash.com/photo-1638536532686-d610adfc8e5c?auto=format&fit=crop&q=80&w=400" },
        { name: "Cycle Gear", img: "https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&q=80&w=400" },
        { name: "Trackers", img: "https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?auto=format&fit=crop&q=80&w=400" }
      ],
      link: "/categories/fitness"
    },
    {
      title: "Kitchen Innovation",
      description: "Transform your cooking experience with AI-powered kitchen gadgets.",
      items: [
        { name: "Air Fryers", img: "https://images.unsplash.com/photo-1626074353765-517a681e40be?auto=format&fit=crop&q=80&w=400" },
        { name: "Coffee Makers", img: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&q=80&w=400" },
        { name: "Blenders", img: "https://images.unsplash.com/photo-1578643463396-0997cb5328c1?auto=format&fit=crop&q=80&w=400" },
        { name: "Smart Scales", img: "https://images.unsplash.com/photo-1585435557343-3b092031a831?auto=format&fit=crop&q=80&w=400" }
      ],
      link: "/categories/kitchen"
    },
    {
      title: "Workspace Upgrades",
      description: "Design the perfect home office for maximum productivity and comfort.",
      items: [
        { name: "Ergo Chairs", img: "https://images.unsplash.com/photo-1505797149-43b0069ec26b?auto=format&fit=crop&q=80&w=400" },
        { name: "Desk Lamps", img: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&q=80&w=400" },
        { name: "Keyboards", img: "https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?auto=format&fit=crop&q=80&w=400" },
        { name: "Monitors", img: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&q=80&w=400" }
      ],
      link: "/categories/workspace"
    },
    {
      title: "Luxury Watches",
      description: "Timeless elegance meets modern precision. Explore our premium collection.",
      items: [
        { name: "Automatic", img: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&q=80&w=400" },
        { name: "Smart Watches", img: "https://images.unsplash.com/photo-1434494878577-86c23bcb06b9?auto=format&fit=crop&q=80&w=400" },
        { name: "Classic", img: "https://images.unsplash.com/photo-1547996160-81dfa63595aa?auto=format&fit=crop&q=80&w=400" },
        { name: "Sport", img: "https://images.unsplash.com/photo-1517502474097-f9b30659dadb?auto=format&fit=crop&q=80&w=400" }
      ],
      link: "/categories/watches"
    },
    {
      title: "Gaming Paradise",
      description: "Level up your gameplay with high-performance gear and immersive tech.",
      items: [
        { name: "Consoles", img: "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?auto=format&fit=crop&q=80&w=400" },
        { name: "Headsets", img: "https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&q=80&w=400" },
        { name: "Controllers", img: "https://images.unsplash.com/photo-1593118247659-3b484b901f25?auto=format&fit=crop&q=80&w=400" },
        { name: "Gaming Desks", img: "https://images.unsplash.com/photo-1587202372775-e229f172b9d7?auto=format&fit=crop&q=80&w=400" }
      ],
      link: "/categories/gaming"
    },
    {
      title: "Audio Experience",
      description: "Crystal clear sound for music lovers and podcast enthusiasts alike.",
      items: [
        { name: "Earbuds", img: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&q=80&w=400" },
        { name: "Speakers", img: "https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&q=80&w=400" },
        { name: "Vinyl Players", img: "https://images.unsplash.com/photo-1603048588665-791ca8aea617?auto=format&fit=crop&q=80&w=400" },
        { name: "Soundbars", img: "https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&q=80&w=400" }
      ],
      link: "/categories/audio"
    },
    {
      title: "Sustainable Living",
      description: "Eco-friendly products designed for a greener, more conscious future.",
      items: [
        { name: "Solar Lights", img: "https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&q=80&w=400" },
        { name: "Eco Bottles", img: "https://images.unsplash.com/photo-1523362628745-0c100150b504?auto=format&fit=crop&q=80&w=400" },
        { name: "Bamboo Decor", img: "https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&q=80&w=400" },
        { name: "Organic Cotton", img: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&q=80&w=400" }
      ],
      link: "/categories/sustainable"
    },
    {
      title: "Pet Care Smart Tech",
      description: "Spoil your furry friends with automated feeders and smart toys.",
      items: [
        { name: "Auto Feeders", img: "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&q=80&w=400" },
        { name: "Smart Collars", img: "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&q=80&w=400" },
        { name: "Pet Cameras", img: "https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?auto=format&fit=crop&q=80&w=400" },
        { name: "Travel Carriers", img: "https://images.unsplash.com/photo-1544568100-847a948585b9?auto=format&fit=crop&q=80&w=400" }
      ],
      link: "/categories/pets"
    },
    {
      title: "Home Security",
      description: "Protect what matters most with AI-driven surveillance and smart locks.",
      items: [
        { name: "Smart Locks", img: "https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&q=80&w=400" },
        { name: "Video Doorbells", img: "https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&q=80&w=400" },
        { name: "Indoor Cams", img: "https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&q=80&w=400" },
        { name: "Sensors", img: "https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&q=80&w=400" }
      ],
      link: "/categories/security"
    },
    {
      title: "Beauty & Grooming",
      description: "Premium tools and products for your daily self-care routine.",
      items: [
        { name: "Facial Steamers", img: "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&q=80&w=400" },
        { name: "Hair Dryers", img: "https://images.unsplash.com/photo-1522338242992-e1a54906a8da?auto=format&fit=crop&q=80&w=400" },
        { name: "Trimmers", img: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&q=80&w=400" },
        { name: "Skincare Kits", img: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&q=80&w=400" }
      ],
      link: "/categories/beauty"
    },
    {
      title: "Travel Essentials",
      description: "Pack smart and travel easy with our curated collection of explorer gear.",
      items: [
        { name: "Backpacks", img: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&q=80&w=400" },
        { name: "Power Banks", img: "https://images.unsplash.com/photo-1609081219090-a6d81d3085bf?auto=format&fit=crop&q=80&w=400" },
        { name: "Neck Pillows", img: "https://images.unsplash.com/photo-1520038410233-7141be7e6f97?auto=format&fit=crop&q=80&w=400" },
        { name: "Organizers", img: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&q=80&w=400" }
      ],
      link: "/categories/travel"
    },
    {
      title: "Health & Wellness",
      description: "Monitor your health and improve your well-being with smart devices.",
      items: [
        { name: "Massagers", img: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=400" },
        { name: "Air Purifiers", img: "https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?auto=format&fit=crop&q=80&w=400" },
        { name: "Pulse Oximeters", img: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=400" },
        { name: "Sleep Trackers", img: "https://images.unsplash.com/photo-1517502474097-f9b30659dadb?auto=format&fit=crop&q=80&w=400" }
      ],
      link: "/categories/health"
    },
    {
      title: "Auto Gadgets",
      description: "Upgrade your vehicle with smart accessories and safety tech.",
      items: [
        { name: "Dash Cams", img: "https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&q=80&w=400" },
        { name: "Vacuum Cleaners", img: "https://images.unsplash.com/photo-1558317374-067fb5f30001?auto=format&fit=crop&q=80&w=400" },
        { name: "Bluetooth Kits", img: "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&q=80&w=400" },
        { name: "Organizers", img: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=400" }
      ],
      link: "/categories/auto"
    },
    {
      title: "Kids Smart Toys",
      description: "Fun meets learning with our collection of educational smart toys.",
      items: [
        { name: "STEM Kits", img: "https://images.unsplash.com/photo-1566694271453-390536dd1f0d?auto=format&fit=crop&q=80&w=400" },
        { name: "Tablets", img: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&q=80&w=400" },
        { name: "Robots", img: "https://images.unsplash.com/photo-1546776310-eef45dd6d63c?auto=format&fit=crop&q=80&w=400" },
        { name: "Drawing Pads", img: "https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?auto=format&fit=crop&q=80&w=400" }
      ],
      link: "/categories/kids"
    },
    {
      title: "Mystery Box Gadgets",
      description: "Feeling lucky? Grab a curated mystery box and discover something new.",
      items: [
        { name: "Tech Surprise", img: "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&q=80&w=400" },
        { name: "Home Surprise", img: "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&q=80&w=400" },
        { name: "Fashion Surprise", img: "https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&q=80&w=400" },
        { name: "Gadget Surprise", img: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=400" }
      ],
      link: "/categories/mystery"
    },
    {
      title: "New Arrivals",
      description: "The very latest additions to our smartly curated catalog.",
      items: [
        { name: "Smart Ring", img: "https://images.unsplash.com/photo-1618424181497-157f25b6ddd5?auto=format&fit=crop&q=80&w=400" },
        { name: "Projectors", img: "https://images.unsplash.com/photo-1535016120720-40c646be5580?auto=format&fit=crop&q=80&w=400" },
        { name: "Drones", img: "https://images.unsplash.com/photo-1507582020474-9a35b7d455d9?auto=format&fit=crop&q=80&w=400" },
        { name: "3D Printers", img: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&q=80&w=400" }
      ],
      link: "/trending"
    }
  ];

  return (
    <div className="animate-fade" style={{ background: 'var(--background)' }}>
      {/* Hero Section */}
      <section style={{ 
        padding: '80px 5% 40px', 
        textAlign: 'center',
        background: 'radial-gradient(circle at top right, var(--primary-glow), transparent 40%)',
        position: 'relative',
        overflow: 'hidden'
      }}>
        <div className="container" style={{ maxWidth: '900px', position: 'relative', zIndex: 1 }}>
          <span className="glass" style={{ 
            padding: '6px 16px', 
            borderRadius: '20px', 
            fontSize: '0.85rem',
            fontWeight: '600',
            border: '1px solid var(--card-border)',
            marginBottom: '20px',
            display: 'inline-block',
            boxShadow: '0 4px 12px rgba(0, 0, 0, 0.02)'
          }}>
            🚀 Future of eCommerce is here
          </span>
          
          <h1 style={{ 
            fontSize: 'clamp(2.5rem, 8vw, 4rem)', 
            marginBottom: '1rem',
            lineHeight: '1.1'
          }}>
            Trending Gadgets. <br />
            <span className="gradient-text">Smartly Curated</span> by AI.
          </h1>
          
          <p style={{ 
            fontSize: '1.1rem', 
            opacity: 0.8, 
            marginBottom: '2.5rem',
            maxWidth: '600px',
            marginInline: 'auto'
          }}>
            Shop the world{"'"}s most innovative products with real-time AI recommendations.
          </p>
          
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
            <Link href="/trending" className="btn-primary">
              Explore Trending
            </Link>
            <Link href="/problem-solving" className="btn-secondary">
              Problem Solvers
            </Link>
          </div>
        </div>
      </section>

      {/* Categorized Sections Grid */}
      <section style={{ padding: '20px 5%', marginTop: '-40px' }}>
        <div className="container">
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
            gap: '20px' 
          }}>
            {categories.map((cat, idx) => (
              <div key={idx} className="glass-card" style={{ 
                padding: '20px',
                display: 'flex',
                flexDirection: 'column',
                gap: '15px',
                background: 'var(--card-bg)',
                border: '1px solid var(--card-border)',
                borderRadius: '12px'
              }}>
                <div style={{ marginBottom: '10px' }}>
                  <h3 style={{ fontSize: '1.25rem', marginBottom: '5px' }}>{cat.title}</h3>
                  <p style={{ fontSize: '0.85rem', opacity: 0.6, lineHeight: '1.4' }}>{cat.description}</p>
                </div>
                <div style={{ 
                  display: 'grid', 
                  gridTemplateColumns: '1fr 1fr', 
                  gap: '12px' 
                }}>
                  {cat.items.map((item, i) => (
                    <Link href={cat.link} key={i} style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
                      <div style={{ 
                        aspectRatio: '1/1', 
                        position: 'relative', 
                        borderRadius: '8px', 
                        overflow: 'hidden',
                        background: 'rgba(0,0,0,0.05)'
                      }}>
                        <Image 
                          src={item.img} 
                          alt={item.name} 
                          fill 
                          style={{ objectFit: 'cover' }}
                        />
                      </div>
                      <span style={{ fontSize: '0.8rem', opacity: 0.8 }}>{item.name}</span>
                    </Link>
                  ))}
                </div>
                <Link href={cat.link} style={{ 
                  marginTop: 'auto', 
                  fontSize: '0.9rem', 
                  color: 'var(--primary)',
                  fontWeight: '600'
                }}>
                  See more
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="container" style={{ padding: '0 5%' }}>
        <RecentlyViewed />
      </div>

      {/* Featured Banner */}
      <section style={{ padding: '60px 5%' }}>
        <div className="container">
          <div className="glass-card" style={{ 
            padding: '40px', 
            textAlign: 'center',
            background: 'linear-gradient(135deg, var(--primary-glow), transparent)',
            borderRadius: '20px',
            border: '1px solid var(--primary-glow)'
          }}>
            <h2 style={{ fontSize: '2rem', marginBottom: '1rem' }}>Solve Daily Problems with AI</h2>
            <p style={{ opacity: 0.8, marginBottom: '2rem' }}>Our AI finds unique gadgets that solve your specific everyday problems.</p>
            <Link href="/problem-solving" className="btn-primary">Try AI Search</Link>
          </div>
        </div>
      </section>

      <NewsletterCapture />
    </div>
  );
}
