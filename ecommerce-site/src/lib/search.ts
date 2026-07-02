import { products, Product } from './products';

/**
 * AI-ready smart search.
 * In a real-world scenario, this would call an LLM or use embeddings.
 * For now, it implements high-accuracy keyword and partial match logic.
 */
// Fuzzy matching helper (Levenshtein distance)
function getLevenshteinDistance(a: string, b: string): number {
  const matrix = Array.from({ length: a.length + 1 }, () => Array(b.length + 1).fill(0));
  for (let i = 0; i <= a.length; i++) matrix[i][0] = i;
  for (let j = 0; j <= b.length; j++) matrix[0][j] = j;

  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      matrix[i][j] = Math.min(matrix[i - 1][j] + 1, matrix[i][j - 1] + 1, matrix[i - 1][j - 1] + cost);
    }
  }
  return matrix[a.length][b.length];
}

export async function getSearchSuggestions(query: string): Promise<string[]> {
  if (!query || query.length < 2) return [];
  const lower = query.toLowerCase();
  
  // Find product names that start with or contain the query
  const matches = products
    .filter(p => p.name.toLowerCase().includes(lower))
    .slice(0, 5)
    .map(p => p.name);
  
  return Array.from(new Set(matches));
}

export async function smartSearch(query: string): Promise<{ products: Product[], correctedQuery?: string }> {
  if (!query) return { products: [] };

  const cleanQuery = query.replace(/₹/g, '').toLowerCase().trim();
  const lowerQuery = cleanQuery;
  
  const synonims: Record<string, string[]> = {
    'cheap': ['under-499', 'pocket friendly', 'affordable', 'low price'],
    'useful': ['problem-solving', 'tool', 'essential', 'utility'],
    'cool': ['trending', 'viral', 'latest', 'popular'],
    'expensive': ['premium', 'luxury', 'high end', 'exclusive'],
    'tech': ['gadget', 'smart', 'electronic', 'ai'],
    'travel': ['portable', 'foldable', 'lightweight'],
    'dumbles': ['dumbbells', 'weights', 'fitness', 'gym'],
    'gym': ['fitness', 'workout', 'dumbbells', 'weights']
  };

  const priceMatch = lowerQuery.match(/(?:under|below|less than|within|price|budget)\s*(\d+)/i);
  const targetPrice = priceMatch ? parseInt(priceMatch[1]) : null;

  const categories = ['trending', 'under-499', 'premium', 'problem-solving'];
  const targetCategory = categories.find(c => lowerQuery.includes(c.replace('-', ' ')));

  const priceKeywords = ['under', 'below', 'less', 'than', 'within', 'price', 'budget'];
  const tokens = lowerQuery.split(/\s+/).filter(t => t.length > 2 && !priceKeywords.includes(t) && isNaN(Number(t)));


  let results = products.filter(product => {
    const searchStr = `${product.name} ${product.description} ${product.category} ${product.benefits.join(' ')}`.toLowerCase();
    
    // Price filter
    if (targetPrice && product.price > targetPrice) return false;
    
    // Category filter
    if (targetCategory && product.category !== targetCategory) return false;
    
    // If only category/price specified, and no other tokens, return all in that category
    if ((targetPrice || targetCategory) && tokens.length === 0) return true;
    
    // Check if ALL search tokens match the product (AND logic)
    // We allow synonyms to satisfy a token.
    return tokens.every(token => {
      const tokenVariations = [token];
      // If token has synonyms, add them to variations
      Object.keys(synonims).forEach(key => {
         if (key === token) tokenVariations.push(...synonims[key]);
         if (synonims[key].includes(token)) {
           tokenVariations.push(key);
           tokenVariations.push(...synonims[key]);
         }
      });
      
      // The token is satisfied if ANY variation matches the product (OR logic for variations)
      return tokenVariations.some(term => {
         const lowerTerm = term.toLowerCase();
         // Exact match or partial match
         if (searchStr.includes(lowerTerm)) return true;
         // Fuzzy match for short tokens (handle misspellings)
         if (lowerTerm.length > 3) {
             const productWords = searchStr.split(/\s+/);
             const maxDistance = lowerTerm.length > 5 ? 2 : 1;
             return productWords.some(word => {
                 if (Math.abs(word.length - lowerTerm.length) > maxDistance) return false;
                 return getLevenshteinDistance(lowerTerm, word) <= maxDistance;
             });
         }
         return false;
      });
    });
  });

  // Autocorrect logic if no results
  let correctedQuery;
  if (results.length === 0 && tokens.length > 0) {
    const allWords = Array.from(new Set(products.flatMap(p => p.name.split(/\s+/))));
    const bestMatch = tokens.map(token => {
      let closest = token;
      let minDistance = token.length > 5 ? 3 : 2; // max distance of 2 for long words, 1 for short words
      allWords.forEach(word => {
        if (Math.abs(token.length - word.length) >= minDistance) return;
        const d = getLevenshteinDistance(token.toLowerCase(), word.toLowerCase());
        if (d < minDistance) {
          minDistance = d;
          closest = word;
        }
      });
      return closest;
    }).join(' ');

    if (bestMatch.toLowerCase() !== lowerQuery.toLowerCase()) {
      correctedQuery = bestMatch;
      // Re-run search with corrected query
      const correctedResults = await smartSearch(bestMatch);
      results = correctedResults.products;
    }
  }

  return { products: results, correctedQuery };
}
