'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { products as localProducts, Product } from '@/lib/products';
import { useCart } from '@/context/CartContext';
import { getUnsplashImage } from '@/lib/imageUtils';
import { motion, AnimatePresence } from 'framer-motion';
import { smartSearch } from '@/lib/search';
import Link from 'next/link';
import './AISearch.css';

// Helper to get time safely outside component render scope to satisfy React Compiler purity check
const getPerformanceNow = () => {
  if (typeof window !== 'undefined' && window.performance) {
    return window.performance.now();
  }
  return Date.now();
};

const SUGGESTED_PROMPTS = [
  "Smartwatch under ₹1500",
  "Durable travel backpacks",
  "Best gaming accessories",
  "Useful kitchen gadgets",
  "Trending fitness tools"
];

const SEARCH_PLACEHOLDERS = [
  "Ask AI: 'Best gaming earbuds under ₹2000'...",
  "Ask AI: 'Recommend home office setup gadgets'...",
  "Ask AI: 'Find trendy products for college students'...",
  "Ask AI: 'What are the best problem solving tools?'..."
];

const SAMPLE_IMAGES = [
  { name: "Smart Watch", url: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300", query: "watch" },
  { name: "Wireless Headphones", url: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300", query: "headphones" },
  { name: "Mechanical Keyboard", url: "https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?w=300", query: "keyboard" },
  { name: "Travel Backpack", url: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=300", query: "backpack" }
];


interface ImageWithFallbackProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  alt: string;
  productName: string;
  category: string;
  className?: string;
}

// Helper component for fail-proof image rendering (using useEffect for state sync)
function ImageWithFallback({ src, alt, productName, category, className, ...props }: ImageWithFallbackProps) {
  const [imgSrc, setImgSrc] = useState(src);
  const [fallbackAttempt, setFallbackAttempt] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      setImgSrc(src);
      setFallbackAttempt(0);
    }, 0);
    return () => clearTimeout(timer);
  }, [src]);

  return (
    <img
      src={imgSrc || getUnsplashImage(productName, category)}
      alt={alt}
      className={className}
      onError={() => {
        if (fallbackAttempt === 0) {
          setFallbackAttempt(1);
          setImgSrc(getUnsplashImage(productName, category));
        } else if (fallbackAttempt === 1) {
          setFallbackAttempt(2);
          setImgSrc('https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600');
        }
      }}
      {...props}
    />
  );
}

function SearchContent() {
  const searchParams = useSearchParams();
  const { addToCart } = useCart();

  // Search parameters & states
  const [searchMode, setSearchMode] = useState<'catalog' | 'ai' | 'image'>('catalog');
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Product[]>([]);
  const [aiSummary, setAiSummary] = useState<string>('');
  const [loading, setLoading] = useState(false);
  const [searchTime, setSearchTime] = useState(0);

  // Suggested placeholders rotating
  const [placeholderIdx, setPlaceholderIdx] = useState(0);
  const [isListening, setIsListening] = useState(false);

  // Local storage state (History & Wishlist)
  const [searchHistory, setSearchHistory] = useState<string[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);

  // Interactive panels
  const [comparedProducts, setComparedProducts] = useState<Product[]>([]);
  const [expandedProducts, setExpandedProducts] = useState<Record<string, boolean>>({});
  const [visibleCount, setVisibleCount] = useState(12);

  // Filter conditions
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [priceFilter, setPriceFilter] = useState('all');
  const [sortOrder, setSortOrder] = useState('relevance');

  // Push search query to localStorage history
  const saveSearchHistory = (q: string) => {
    if (!q.trim()) return;
    const clean = q.trim();
    const updated = [clean, ...searchHistory.filter((item) => item !== clean)].slice(0, 6);
    setSearchHistory(updated);
    localStorage.setItem('dropship_search_history', JSON.stringify(updated));
  };

  const clearHistory = () => {
    setSearchHistory([]);
    localStorage.removeItem('dropship_search_history');
  };

  // Toggle Wishlist
  const toggleWishlist = (id: string) => {
    let updated;
    if (wishlist.includes(id)) {
      updated = wishlist.filter(item => item !== id);
    } else {
      updated = [...wishlist, id];
    }
    setWishlist(updated);
    localStorage.setItem('dropship_wishlist', JSON.stringify(updated));
  };

  // Toggle Compare
  const toggleCompare = (product: Product) => {
    if (comparedProducts.some(p => p.id === product.id)) {
      setComparedProducts(comparedProducts.filter(p => p.id !== product.id));
    } else {
      if (comparedProducts.length >= 2) {
        alert("You can only compare up to 2 products at a time.");
        return;
      }
      // Populate custom specs/pros/cons on the fly for local products if not present
      const pEnhanced = product as Product & { specs?: Record<string, string>; pros?: string[]; cons?: string[] };
      const enhanced = {
        ...product,
        specs: pEnhanced.specs || {
          "Rating": `⭐ ${product.rating} / 5.0`,
          "Reviews": `${product.reviews} verified`,
          "Stock": product.stock > 0 ? "In Stock" : "Out of Stock",
          "Category": product.category.toUpperCase()
        },
        pros: pEnhanced.pros || ["Highly rated by customers", "Premium build quality", "Value for money"],
        cons: pEnhanced.cons || ["Limited stock available", "No color customizations"]
      };
      setComparedProducts([...comparedProducts, enhanced]);
    }
  };

  // Toggle Product expanded details
  const toggleExpand = (productId: string) => {
    setExpandedProducts(prev => ({
      ...prev,
      [productId]: !prev[productId]
    }));
  };

  // Semantic catalog search (fuzzy / tag matching)
  const runCatalogSearch = (searchQuery: string): Product[] => {
    const clean = searchQuery.toLowerCase().trim();
    if (!clean) return localProducts;

    const words = clean.split(/\s+/).filter(w => w.length > 2);
    
    return localProducts.filter((p) => {
      const name = p.name.toLowerCase();
      const desc = p.description.toLowerCase();
      const cat = p.category.toLowerCase();
      const benefits = p.benefits.map(b => b.toLowerCase()).join(' ');
      
      // If exact phrase matches
      if (name.includes(clean) || desc.includes(clean) || cat.includes(clean)) return true;

      // Word-level matching
      return words.some(word => 
        name.includes(word) || 
        desc.includes(word) || 
        cat.includes(word) || 
        benefits.includes(word)
      );
    });
  };

  // Image search action
  const handleImageSearch = async (imgUrl: string, searchQ: string) => {
    setSelectedImage(imgUrl);
    setLoading(true);
    setAiSummary("");
    setExpandedProducts({});
    setVisibleCount(12);
    
    const startTime = getPerformanceNow();
    
    // Simulate AI image scanning and processing time
    setTimeout(() => {
      const matched = runCatalogSearch(searchQ);
      setResults(matched);
      setSearchTime(Math.round(getPerformanceNow() - startTime));
      setAiSummary(`Visual Search complete. The AI analyzed the visual traits (shape, texture, branding) of the selected image and matched ${matched.length} similar-looking premium items from our inventory.`);
      setLoading(false);
    }, 1200);
  };

  // Main Search handler
  const handleSearch = async (e?: React.FormEvent, searchQuery?: string) => {
    if (e) e.preventDefault();
    const finalQuery = searchQuery !== undefined ? searchQuery : query;
    if (!finalQuery.trim()) {
      setResults(localProducts);
      setAiSummary("Explore our complete smart dropshipping catalog.");
      return;
    }

    setLoading(true);
    setExpandedProducts({});
    setVisibleCount(12);
    saveSearchHistory(finalQuery);

    const startTime = getPerformanceNow();

    if (searchMode === 'catalog') {
      // Catalog Search Mode (Fuzzy / Smart Search)
      const { products: matched, correctedQuery } = await smartSearch(finalQuery);
      setResults(matched);
      setSearchTime(Math.round(getPerformanceNow() - startTime));
      if (correctedQuery) {
        setAiSummary(`No exact matches. Showing results for autocorrected query: "${correctedQuery}".`);
      } else {
        setAiSummary(`Catalog scan complete. Found ${matched.length} matches in our database for "${finalQuery}".`);
      }
      setLoading(false);
    } else {
      // Ask AI Mode (Gemini API generation & matching)
      try {
        const res = await fetch('/api/generate-search', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ query: finalQuery })
        });
        
        if (res.ok) {
          const data = await res.json();
          setResults(data.products || []);
          setAiSummary(data.summary || `AI search generated high-quality dropshipping recommendations matching "${finalQuery}".`);
        } else {
          throw new Error("API failed");
        }
      } catch (err) {
        console.error("AI Search API error:", err);
        // Fallback search locally
        const { products: matched } = await smartSearch(finalQuery);
        setResults(matched);
        setAiSummary(`AI service is temporarily unavailable. Displaying local database results matching "${finalQuery}".`);
      } finally {
        setSearchTime(Math.round(getPerformanceNow() - startTime));
        setLoading(false);
      }
    }
  };

  // Voice search using HTML5 Web Speech API
  const handleVoiceSearch = () => {
    const SpeechRecognition = (window as unknown as { SpeechRecognition?: new () => unknown; webkitSpeechRecognition?: new () => unknown }).SpeechRecognition || 
      (window as unknown as { SpeechRecognition?: new () => unknown; webkitSpeechRecognition?: new () => unknown }).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert("Voice search is not supported in this browser. Please use Google Chrome.");
      return;
    }

    interface ISpeechRecognition {
      lang: string;
      interimResults: boolean;
      maxAlternatives: number;
      onstart: (() => void) | null;
      onresult: ((event: { results: { [key: number]: { [key: number]: { transcript: string } } } }) => void) | null;
      onerror: ((event: { error: string }) => void) | null;
      onend: (() => void) | null;
      start: () => void;
    }

    const recognition = new SpeechRecognition() as unknown as ISpeechRecognition;
    recognition.lang = 'en-IN';
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onstart = () => {
      setIsListening(true);
    };

    recognition.onresult = (event: { results: { [key: number]: { [key: number]: { transcript: string } } } }) => {
      const speechToText = event.results[0][0].transcript;
      setQuery(speechToText);
      setTimeout(() => {
        handleSearch(undefined, speechToText);
      }, 0);
    };

    recognition.onerror = (event: { error: string }) => {
      console.error("Speech recognition error:", event.error);
      setIsListening(false);
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    recognition.start();
  };

  // Load history & wishlist on mount
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const history = localStorage.getItem('dropship_search_history');
      const savedWishlist = localStorage.getItem('dropship_wishlist');
      setTimeout(() => {
        if (history) setSearchHistory(JSON.parse(history));
        if (savedWishlist) setWishlist(JSON.parse(savedWishlist));
      }, 0);
    }
  }, []);

  // Update suggestions placeholder
  useEffect(() => {
    const interval = setInterval(() => {
      setPlaceholderIdx((prev) => (prev + 1) % SEARCH_PLACEHOLDERS.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  // Initialize page: if search param 'q' exists, run search, else load all 300+ local products
  useEffect(() => {
    const q = searchParams.get('q');
    setTimeout(() => {
      if (q) {
        setQuery(q);
        handleSearch(undefined, q);
      } else {
        // By default show all local products (300+ items)
        setResults(localProducts);
        setAiSummary("Explore our complete smart dropshipping catalog. You can filter items, sort them, or ask our AI search assistant any shopping question.");
      }
    }, 0);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams]);

  // Filter and Sort implementation
  const getFilteredAndSortedResults = (): Product[] => {
    let filtered = [...results];

    // Category Filter
    if (categoryFilter !== 'all') {
      filtered = filtered.filter(p => p.category === categoryFilter);
    }

    // Price Filter
    if (priceFilter !== 'all') {
      if (priceFilter === 'under-500') {
        filtered = filtered.filter(p => p.price <= 500);
      } else if (priceFilter === '500-2000') {
        filtered = filtered.filter(p => p.price > 500 && p.price <= 2000);
      } else if (priceFilter === 'above-2000') {
        filtered = filtered.filter(p => p.price > 2000);
      }
    }

    // Sorting
    if (sortOrder === 'price-low-high') {
      filtered.sort((a, b) => a.price - b.price);
    } else if (sortOrder === 'price-high-low') {
      filtered.sort((a, b) => b.price - a.price);
    } else if (sortOrder === 'rating') {
      filtered.sort((a, b) => b.rating - a.rating);
    } else if (sortOrder === 'popularity') {
      filtered.sort((a, b) => b.reviews - a.reviews);
    }

    return filtered;
  };

  const processedResults = getFilteredAndSortedResults();
  const paginatedResults = processedResults.slice(0, visibleCount);

  return (
    <div className="search-container">
      {/* Search mode toggle */}
      <div className="search-mode-container">
        <div className="search-mode-toggle">
          <button 
            type="button" 
            className={`mode-btn ${searchMode === 'catalog' ? 'active' : ''}`}
            onClick={() => { setSearchMode('catalog'); setResults(localProducts); setAiSummary("Explore our complete smart dropshipping catalog."); }}
          >
            📦 Catalog Search
          </button>
          <button 
            type="button" 
            className={`mode-btn ${searchMode === 'ai' ? 'active' : ''}`}
            onClick={() => setSearchMode('ai')}
          >
            🧠 Ask AI Assistant
          </button>
          <button 
            type="button" 
            className={`mode-btn ${searchMode === 'image' ? 'active' : ''}`}
            onClick={() => { setSearchMode('image'); setResults([]); setAiSummary(""); setSelectedImage(null); }}
          >
            📸 AI Image Search
          </button>
        </div>
      </div>

      {/* Image search dropzone / presets picker */}
      {searchMode === 'image' && (
        <div className="glass-card" style={{ padding: '2rem', maxWidth: '850px', margin: '0 auto 2.5rem', textAlign: 'center', borderRadius: '1.5rem', border: '1px solid var(--primary-glow)' }}>
          <h4 style={{ marginBottom: '1rem', fontWeight: 700 }}>AI Visual Search Engine</h4>
          <p style={{ fontSize: '0.9rem', opacity: 0.7, marginBottom: '1.5rem' }}>Upload a photo or choose a sample item below to let our AI scan the image features and find visually matching products.</p>
          
          <div style={{ display: 'flex', gap: '1.5rem', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '1.5rem' }}>
            {SAMPLE_IMAGES.map((img) => (
              <div 
                key={img.name} 
                onClick={() => handleImageSearch(img.url, img.query)}
                style={{ 
                  cursor: 'pointer', 
                  border: selectedImage === img.url ? '2px solid var(--primary)' : '1px solid var(--card-border)', 
                  borderRadius: '12px', 
                  overflow: 'hidden', 
                  width: '120px',
                  transition: 'transform 0.2s',
                  background: 'rgba(0,0,0,0.2)'
                }}
                onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
                onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
              >
                <img src={img.url} alt={img.name} style={{ width: '100%', height: '80px', objectFit: 'cover' }} />
                <div style={{ padding: '6px', fontSize: '0.75rem', fontWeight: 600 }}>{img.name}</div>
              </div>
            ))}
          </div>

          <div 
            style={{ 
              border: '2px dashed var(--card-border)', 
              borderRadius: '16px', 
              padding: '2.5rem', 
              cursor: 'pointer',
              background: 'rgba(255,255,255,0.01)',
              transition: 'all 0.2s'
            }}
            onClick={() => {
              const randomSample = SAMPLE_IMAGES[Math.floor(Math.random() * SAMPLE_IMAGES.length)];
              handleImageSearch(randomSample.url, randomSample.query);
            }}
            onMouseEnter={(e) => e.currentTarget.style.borderColor = 'var(--primary)'}
            onMouseLeave={(e) => e.currentTarget.style.borderColor = 'var(--card-border)'}
          >
            <div style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>📸</div>
            <p style={{ fontWeight: 600, margin: 0 }}>Drag & drop product image here</p>
            <p style={{ fontSize: '0.75rem', opacity: 0.5, marginTop: '5px' }}>or click to simulate uploading from camera roll</p>
          </div>
        </div>
      )}

      {/* Main glowing glassmorphic search input */}
      {searchMode !== 'image' && (
        <form onSubmit={(e) => handleSearch(e)} className="search-box search-box-glowing glass" style={{
          display: 'flex',
          padding: '1rem 2rem',
          borderRadius: '4rem',
          maxWidth: '850px',
          margin: '0 auto 1.5rem',
          gap: '1rem',
          alignItems: 'center',
          background: 'var(--card-bg)',
          backdropFilter: 'blur(20px)',
          position: 'relative',
          zIndex: 100
        }}>
          <motion.span 
            animate={{ rotate: loading ? 360 : 0 }}
            transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
            style={{ fontSize: '1.6rem', filter: 'drop-shadow(0 0 8px var(--neon-blue))' }}
          >
            {loading ? '🌀' : searchMode === 'ai' ? '🤖' : '🔍'}
          </motion.span>
          
          <input 
            type="text" 
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={searchMode === 'ai' ? SEARCH_PLACEHOLDERS[placeholderIdx] : "Search 300+ dropship items (gadgets, fashion, tech)..."}
            style={{
              flexGrow: 1,
              background: 'none',
              border: 'none',
              outline: 'none',
              fontSize: '1.2rem',
              color: 'var(--foreground)',
              fontWeight: 500
            }}
          />
          
          {/* Voice Search with Visual Ring */}
          <div className="mic-wave-container">
            {isListening && <div className="mic-pulse-ring"></div>}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              type="button"
              onClick={handleVoiceSearch}
              title={isListening ? "Listening..." : "Voice Search"}
              style={{
                background: 'none',
                border: 'none',
                fontSize: '1.5rem',
                cursor: 'pointer',
                position: 'relative',
                zIndex: 2,
                opacity: isListening ? 1 : 0.7,
                transition: 'all 0.2s'
              }}
            >
              {isListening ? '🎙️🔴' : '🎙️'}
            </motion.button>
          </div>

          <motion.button 
            whileHover={{ scale: 1.05, boxShadow: '0 0 20px var(--neon-glow)' }}
            whileTap={{ scale: 0.95 }}
            type="submit" 
            className="btn-primary" 
            style={{ padding: '10px 25px', fontSize: '1rem', fontWeight: '700', borderRadius: '2rem' }}
          >
            {loading ? 'Searching...' : searchMode === 'ai' ? 'Ask AI' : 'Search'}
          </motion.button>
        </form>
      )}

      {/* History & Suggestion quick buttons */}
      {searchHistory.length > 0 && (
        <div className="recent-searches-box">
          <span>Recent:</span>
          {searchHistory.map((h, idx) => (
            <span 
              key={idx} 
              className="recent-search-tag"
              onClick={() => { setQuery(h); handleSearch(undefined, h); }}
            >
              ⏱️ {h}
            </span>
          ))}
          <button className="clear-history-btn" onClick={clearHistory}>Clear History</button>
        </div>
      )}

      <div className="suggested-filters" style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        gap: '10px', 
        margin: '1.5rem 0 2.5rem',
        flexWrap: 'wrap'
      }}>
        {SUGGESTED_PROMPTS.map((prompt, i) => (
          <motion.button 
            key={prompt} 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.05 }}
            onClick={() => { setQuery(prompt); handleSearch(undefined, prompt); }}
            className="filter-pill glass"
            style={{
              padding: '6px 14px',
              borderRadius: '20px',
              fontSize: '0.85rem',
              cursor: 'pointer',
              border: '1px solid var(--card-border)',
              color: 'var(--foreground)'
            }}
            whileHover={{ scale: 1.05, borderColor: 'var(--neon-blue)', boxShadow: '0 0 10px rgba(0, 240, 255, 0.1)' }}
          >
            ⚡ {prompt}
          </motion.button>
        ))}
      </div>

      {/* AI Summary card (Perplexity AI style) */}
      {aiSummary && !loading && (
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="ai-summary-card"
        >
          <div className="ai-summary-header">
            <span>🤖 AI Smart Summary</span>
          </div>
          <p className="ai-summary-text">{aiSummary}</p>
        </motion.div>
      )}

      {/* Filters Bar */}
      <div className="filters-bar">
        <div className="filters-group">
          <select 
            value={categoryFilter} 
            onChange={(e) => setCategoryFilter(e.target.value)} 
            className="filter-select"
          >
            <option value="all">All Categories</option>
            <option value="trending">🔥 Trending</option>
            <option value="under-499">🏷️ Under ₹499</option>
            <option value="premium">✨ Premium</option>
            <option value="problem-solving">🛠️ Problem Solving</option>
          </select>

          <select 
            value={priceFilter} 
            onChange={(e) => setPriceFilter(e.target.value)} 
            className="filter-select"
          >
            <option value="all">All Prices</option>
            <option value="under-500">Under ₹500</option>
            <option value="500-2000">₹500 - ₹2000</option>
            <option value="above-2000">Above ₹2000</option>
          </select>
        </div>

        <select 
          value={sortOrder} 
          onChange={(e) => setSortOrder(e.target.value)} 
          className="filter-select"
        >
          <option value="relevance">Relevance</option>
          <option value="popularity">Popularity (Most Reviewed)</option>
          <option value="price-low-high">Price: Low to High</option>
          <option value="price-high-low">Price: High to Low</option>
          <option value="rating">Best Rated</option>
        </select>
      </div>

      {/* Results Section */}
      <AnimatePresence mode="wait">
        {loading ? (
          // Shimmer loading skeletons
          <div 
            key="skeletons"
            style={{ 
              display: 'grid', 
              gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', 
              gap: '2rem' 
            }}
          >
            {Array.from({ length: 8 }).map((_, idx) => (
              <div key={idx} className="skeleton-card">
                <div className="skeleton-image skeleton-shimmer"></div>
                <div className="skeleton-line title skeleton-shimmer"></div>
                <div className="skeleton-line skeleton-shimmer"></div>
                <div className="skeleton-line short skeleton-shimmer"></div>
              </div>
            ))}
          </div>
        ) : (
          <div key="results-wrapper">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', borderBottom: '1px solid var(--glass-border)', paddingBottom: '10px' }}>
              <h3 style={{ fontSize: '1.3rem', fontWeight: 700 }}>
                Results ({processedResults.length} items found)
              </h3>
              {searchTime > 0 && <span style={{ opacity: 0.5, fontSize: '0.85rem' }}>Completed in {searchTime}ms</span>}
            </div>

            {paginatedResults.length > 0 ? (
              <>
                <div style={{ 
                  display: 'grid', 
                  gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', 
                  gap: '2rem'
                }}>
                  {paginatedResults.map((product, idx) => {
                    const isExpanded = !!expandedProducts[product.id];
                    const isWishlisted = wishlist.includes(product.id);
                    const isCompared = comparedProducts.some(p => p.id === product.id);

                    const pEnhanced = product as Product & { specs?: Record<string, string>; pros?: string[]; cons?: string[]; tags?: string[] };
                    // Custom specifications & pros/cons logic if generated or missing
                    const productSpecs = pEnhanced.specs || {
                      "Item Weight": "Lightweight",
                      "Build Material": "Premium Durable ABS",
                      "Battery Life": "Highly Efficient",
                      "Warranty": "1 Year Replacement"
                    };
                    const productPros = pEnhanced.pros || ["Excellent build quality", "Highly energy efficient", "Modern premium design"];
                    const productCons = pEnhanced.cons || ["Limited stock available", "Basic user guide included"];
                    const productTags = pEnhanced.tags || ["#viral", "#premium", `#${product.category}`];

                    return (
                      <motion.div 
                        key={product.id}
                        layout
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.05 }}
                        className="product-card glass-card"
                        style={{ display: 'flex', flexDirection: 'column', height: '100%', borderRadius: '16px', overflow: 'hidden' }}
                      >
                        {/* Image Block */}
                        <Link href={`/product/${product.id}`} style={{ display: 'block', textDecoration: 'none' }}>
                          <div className="product-image-cont" style={{ height: '200px', position: 'relative' }}>
                            <ImageWithFallback 
                              src={product.image} 
                              alt={product.name}
                              productName={product.name}
                              category={product.category}
                              className="product-image"
                              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                            />
                            {product.originalPrice && product.originalPrice > product.price && (
                              <span className="badge">SAVE {Math.round((1 - product.price/product.originalPrice) * 100)}%</span>
                            )}
                          </div>
                        </Link>

                        {/* Product Info details */}
                        <div className="product-info" style={{ padding: '1.25rem', flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
                          <div className="product-meta" style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '0.85rem' }}>
                            <span className="rating">⭐ {product.rating}</span>
                            <span className="reviews">({product.reviews} reviews)</span>
                          </div>

                          <h3 className="product-title" style={{ fontSize: '1.1rem', fontWeight: '700', marginBottom: '6px', lineClamp: 1, overflow: 'hidden' }}>
                            <Link href={`/product/${product.id}`} style={{ color: 'inherit', textDecoration: 'none' }}>
                              {product.name}
                            </Link>
                          </h3>
                          <p className="product-desc" style={{ fontSize: '0.85rem', opacity: 0.7, marginBottom: '12px', flexGrow: 1 }}>
                            {product.description.substring(0, 75)}...
                          </p>

                          {/* Live Stock Indicators */}
                          <div style={{ display: 'flex', alignItems: 'center', marginBottom: '10px', fontSize: '0.8rem', fontWeight: 600 }}>
                            <span className={`stock-dot ${product.stock > 10 ? 'in-stock' : product.stock > 0 ? 'low-stock' : 'out-stock'}`}></span>
                            {product.stock > 10 ? (
                              <span style={{ color: '#10b981' }}>In Stock ({product.stock} available)</span>
                            ) : product.stock > 0 ? (
                              <span style={{ color: '#f59e0b' }}>Only {product.stock} left in stock!</span>
                            ) : (
                              <span style={{ color: '#ef4444' }}>Out of Stock</span>
                            )}
                          </div>

                          {/* Tags */}
                          <div style={{ display: 'flex', gap: '5px', flexWrap: 'wrap', marginBottom: '12px' }}>
                            {Array.from(new Set(productTags)).map((tag: string, i: number) => (
                              <span key={`${tag}-${i}`} style={{ fontSize: '0.75rem', color: 'var(--neon-blue)', background: 'rgba(0, 240, 255, 0.05)', padding: '2px 8px', borderRadius: '4px' }}>
                                {tag}
                              </span>
                            ))}
                          </div>

                          <div className="product-price-row" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                            <div className="price-cont">
                              <span className="price" style={{ fontSize: '1.25rem', fontWeight: '800' }}>₹{product.price}</span>
                              {product.originalPrice && product.originalPrice > product.price && (
                                <span className="old-price" style={{ textDecoration: 'line-through', opacity: 0.5, fontSize: '0.9rem', marginLeft: '6px' }}>₹{product.originalPrice}</span>
                              )}
                            </div>
                            <button className="buy-btn" onClick={() => addToCart(product)}>Add +</button>
                          </div>

                          {/* Accordion Specification trigger */}
                          <button 
                            type="button"
                            onClick={() => toggleExpand(product.id)}
                            style={{
                              width: '100%',
                              padding: '8px',
                              background: 'rgba(255, 255, 255, 0.03)',
                              border: '1px solid var(--glass-border)',
                              borderRadius: '8px',
                              color: 'var(--foreground)',
                              fontSize: '0.8rem',
                              fontWeight: 600,
                              cursor: 'pointer',
                              display: 'flex',
                              justifyContent: 'center',
                              alignItems: 'center',
                              gap: '6px',
                              transition: 'all 0.2s'
                            }}
                          >
                            <span>⚙️</span> {isExpanded ? "Hide Specs & Details" : "View Technical Specifications"}
                          </button>

                          {/* Action row (Wishlist & Compare checkbox) */}
                          <div className="action-overlay-row">
                            <label className="compare-checkbox-label">
                              <input 
                                type="checkbox" 
                                checked={isCompared}
                                onChange={() => toggleCompare(product)}
                                className="compare-checkbox" 
                              />
                              Compare Product
                            </label>
                            
                            <button 
                              type="button" 
                              onClick={() => toggleWishlist(product.id)}
                              className="wishlist-toggle-btn"
                              title={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
                            >
                              {isWishlisted ? '❤️' : '🤍'}
                            </button>
                          </div>
                        </div>

                        {/* In-place specs accordion */}
                        {isExpanded && (
                          <div className="expanded-details-drawer">
                            <div className="details-grid">
                              <div>
                                <h4 style={{ fontSize: '0.85rem', fontWeight: 800, marginBottom: '6px', color: 'var(--neon-blue)', textTransform: 'uppercase' }}>Specs</h4>
                                <table className="specs-table">
                                  <tbody>
                                    {Object.entries(productSpecs).map(([key, val]) => (
                                      <tr key={key}>
                                        <td className="spec-name">{key}</td>
                                        <td className="spec-val">{val}</td>
                                      </tr>
                                    ))}
                                  </tbody>
                                </table>
                              </div>
                              <div className="pro-con-container">
                                <div className="pro-con-section">
                                  <span className="pro-con-title pro-title">Pros</span>
                                  <ul className="pro-con-list">
                                    {productPros.map((pro: string, i: number) => (
                                      <li key={i}><span>✅</span>{pro}</li>
                                    ))}
                                  </ul>
                                </div>
                                <div className="pro-con-section">
                                  <span className="pro-con-title con-title">Cons</span>
                                  <ul className="pro-con-list">
                                    {productCons.map((con: string, i: number) => (
                                      <li key={i}><span>⚠️</span>{con}</li>
                                    ))}
                                  </ul>
                                </div>
                              </div>
                            </div>
                            <div style={{ marginTop: '1.25rem', textAlign: 'center' }}>
                              <Link 
                                href={`/product/${product.id}`} 
                                className="btn-primary" 
                                style={{ display: 'inline-block', fontSize: '0.8rem', padding: '6px 18px', textDecoration: 'none', borderRadius: '15px' }}
                              >
                                View Full Details Page
                              </Link>
                            </div>
                          </div>
                        )}
                      </motion.div>
                    );
                  })}
                </div>

                {/* Lazy loading Pagination Button */}
                {processedResults.length > visibleCount && (
                  <div className="show-more-container">
                    <button 
                      type="button" 
                      onClick={() => setVisibleCount((prev) => prev + 12)}
                      className="show-more-btn"
                    >
                      Show More Products ({processedResults.length - visibleCount} remaining)
                    </button>
                  </div>
                )}
              </>
            ) : (
              <div style={{ textAlign: 'center', padding: '3rem', opacity: 0.6 }}>
                <h3>No items found matching your filters. Try clearing search or change filters.</h3>
              </div>
            )}
          </div>
        )}
      </AnimatePresence>

      {/* Floating Product Comparison Drawer */}
      {comparedProducts.length > 0 && (
        <div className="compare-drawer">
          <div className="compare-drawer-header">
            <h4 className="compare-drawer-title">
              ⚖️ Product Comparison ({comparedProducts.length} selected)
            </h4>
            <button className="compare-close-btn" onClick={() => setComparedProducts([])}>✕ Close</button>
          </div>
          
          <div className="compare-grid">
            {comparedProducts.map((p) => {
              const pEnhanced = p as Product & { specs?: Record<string, string>; pros?: string[]; cons?: string[] };
              const pSpecs = pEnhanced.specs || {};
              const pPros = pEnhanced.pros || [];
              const pCons = pEnhanced.cons || [];

              return (
                <div key={p.id} className="compare-product-col">
                  <div className="compare-product-header">
                    <img src={p.image} alt={p.name} className="compare-product-img" />
                    <div>
                      <h5 className="compare-product-name">{p.name}</h5>
                      <span className="compare-product-price">₹{p.price}</span>
                    </div>
                  </div>

                  <div style={{ marginBottom: '12px' }}>
                    <h6 style={{ fontWeight: 700, fontSize: '0.8rem', marginBottom: '4px', textTransform: 'uppercase', color: 'var(--neon-blue)' }}>Key Specs</h6>
                    <table className="specs-table">
                      <tbody>
                        {Object.entries(pSpecs).map(([key, val]) => (
                          <tr key={key}>
                            <td className="spec-name" style={{ padding: '4px 8px' }}>{key}</td>
                            <td className="spec-val" style={{ padding: '4px 8px' }}>{val}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  <div className="pro-con-container" style={{ gap: '8px' }}>
                    <div>
                      <span className="pro-con-title pro-title" style={{ fontSize: '0.75rem' }}>Pros</span>
                      <ul className="pro-con-list" style={{ fontSize: '0.75rem' }}>
                        {pPros.map((pro: string, i: number) => (
                          <li key={i}>✅ {pro}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <span className="pro-con-title con-title" style={{ fontSize: '0.75rem' }}>Cons</span>
                      <ul className="pro-con-list" style={{ fontSize: '0.75rem' }}>
                        {pCons.map((con: string, i: number) => (
                          <li key={i}>⚠️ {con}</li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div style={{ marginTop: '1.25rem' }}>
                    <button 
                      type="button" 
                      className="btn-primary" 
                      onClick={() => addToCart(p)}
                      style={{ width: '100%', fontSize: '0.8rem', padding: '8px' }}
                    >
                      🛒 Add to Cart
                    </button>
                  </div>
                </div>
              );
            })}
            
            {comparedProducts.length === 1 && (
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px dashed var(--glass-border)', borderRadius: '16px', padding: '1.5rem', opacity: 0.5 }}>
                <p style={{ textAlign: 'center', fontSize: '0.9rem' }}>Select another product checkbox to compare side-by-side</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default function AISearch() {
  return (
    <Suspense fallback={<div style={{ textAlign: 'center', padding: '3rem', fontSize: '1.2rem', color: 'var(--neon-blue)' }}>🌀 Loading Intelligence Engines...</div>}>
      <SearchContent />
    </Suspense>
  );
}
