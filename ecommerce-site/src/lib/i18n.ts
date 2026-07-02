export type Language = 'en' | 'hi';

export const translations = {
  en: {
    heroTitle: 'Trending Gadgets. Smartly Curated by AI.',
    heroSubtitle: 'Shop the world\'s most innovative products with real-time AI recommendations.',
    exploreBtn: 'Explore Trending',
    searchPlaceholder: 'Search gadgets, fashion...',
    cart: 'Cart',
    trending: 'Trending',
    categories: 'Categories',
    problemSolving: 'Problem Solving',
    under499: 'Under ₹499',
  },
  hi: {
    heroTitle: 'ट्रेंडिंग गैजेट्स। AI द्वारा स्मार्टली चुने गए।',
    heroSubtitle: 'दुनिया के सबसे इनोवेटिव प्रोडक्ट्स खरीदें, रियल-टाइम AI रिकमेंडेशन के साथ।',
    exploreBtn: 'ट्रेंडिंग देखें',
    searchPlaceholder: 'गैजेट्स, फैशन खोजें...',
    cart: 'कार्ट',
    trending: 'ट्रेंडिंग',
    categories: 'कैटेगरी',
    problemSolving: 'प्रॉब्लम सॉल्विंग',
    under499: '₹499 के अंदर',
  }
};

export type TranslationType = typeof translations.en;
