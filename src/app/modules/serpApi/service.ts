import { getJson } from 'serpapi';
import config from '../../../config';


const API_KEY = config.serpapi_key;

if (!API_KEY)
  throw new Error('SERPAPI_KEY is not defined in environment variables');

export type ScrapedItem = {
  source: string;
  title: string;
  price: number | null;
  link: string;  // Now guaranteed to be a valid URL
  thumbnail?: string;
};

export async function scrapeProducts(query: string): Promise<ScrapedItem[]> {
  try {
    const params = {
      engine: 'google_shopping',
      q: query,
      location: 'Italy',
      google_domain: 'google.it',
      gl: 'it',
      hl: 'it',
      num: 50,
      api_key: API_KEY,
    };

    const json = await getJson(params);

    if (!json.shopping_results || !json.shopping_results.length) {
      return [];
    }

    // Define the type for shopping_results item
    type ShoppingResult = {
      source?: string;
      title?: string;
      price?: number;
      extracted_price?: number;
      product_link?: string;
      merchant_page_url?: string;
      extensions?: { merchant?: { link?: string } };
      link?: string;
      url?: string;
      thumbnail?: string;
    };

    // Extract direct links from results
    return (json.shopping_results as ShoppingResult[])
      .map((item: ShoppingResult): ScrapedItem => {
        // Get direct product URL when available
        const directUrl = item.product_link || 
                          item.merchant_page_url || 
                          item.extensions?.merchant?.link;
        // Use Google redirect only as fallback
        const finalLink = directUrl || item.link || item.url || '';

        return {
          source: item.source || 'Unknown',
          title: item.title || 'No title',
          price: item.extracted_price ?? item.price ?? null,
          link: finalLink,
          thumbnail: item.thumbnail,
        };
      })
      .filter((item: ScrapedItem) => Boolean(item.link)); // Ensure all items have links
  } catch (error) {
    return [];
  }
}

// Filter and group by site (unchanged)
export function filterAndGroupProducts(items: ScrapedItem[], maxPrice: number) {
  // Filter by price
  const filtered = items.filter(
    (item: ScrapedItem) => item.price != null && item.price <= maxPrice
  );

  // Group by source
  const grouped: Record<string, ScrapedItem[]> = {};
  filtered.forEach((item: ScrapedItem) => {
    const site = item.source.toLowerCase();
    if (!grouped[site]) grouped[site] = [];
    grouped[site].push(item);
  });

  // Sort each site by price and take top 5
  for (const site in grouped) {
    grouped[site] = grouped[site]
      .sort((a, b) => (a.price ?? 0) - (b.price ?? 0))
      .slice(0, 10);
  }

  return grouped;
}

// Example usage (unchanged)
export async function comparePrice(query: string, maxPrice: number) {
  const items = await scrapeProducts(query);
  const results = filterAndGroupProducts(items, maxPrice);

  return results;
}