// Simple client-side search across products
import { products } from '../data/products.js';

export function searchProducts(query) {
  const lower = query.toLowerCase().trim();
  if (!lower) return [];
  return products.filter(p =>
    p.name.toLowerCase().includes(lower) ||
    p.category.toLowerCase().includes(lower) ||
    p.subcategory.toLowerCase().includes(lower) ||
    p.tags.some(tag => tag.toLowerCase().includes(lower))
  );
}
