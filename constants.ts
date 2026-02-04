
import { Product } from './types';

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Minimalist Oversized Tee',
    price: 45,
    category: 'Streetwear',
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&q=80&w=800',
    description: 'A heavy-weight premium cotton tee with a modern oversized silhouette.',
    inStock: true
  },
  {
    id: '2',
    name: 'Classic Linen Blazer',
    price: 185,
    category: 'Formal',
    image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&q=80&w=800',
    description: 'Breathable Italian linen tailored for a relaxed yet sharp profile.',
    inStock: true
  },
  {
    id: '3',
    name: 'Vintage Wash Denim',
    price: 120,
    category: 'Streetwear',
    image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&q=80&w=800',
    description: 'High-waisted rigid denim in a timeless medium wash.',
    inStock: true
  },
  {
    id: '4',
    name: 'Silk Slip Dress',
    price: 160,
    category: 'Formal',
    image: 'https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc?auto=format&fit=crop&q=80&w=800',
    description: 'Elegant mulberry silk dress that flows with every movement.',
    inStock: true
  },
  {
    id: '5',
    name: 'Cashmere Knit Sweater',
    price: 210,
    category: 'Essentials',
    image: 'https://images.unsplash.com/photo-1556905055-8f358a7a4bb4?auto=format&fit=crop&q=80&w=800',
    description: 'Incredibly soft 100% cashmere staple for the colder months.',
    inStock: true
  },
  {
    id: '6',
    name: 'Structured Leather Tote',
    price: 295,
    category: 'Accessories',
    image: 'https://images.unsplash.com/photo-1584917033904-491a84b2ebf1?auto=format&fit=crop&q=80&w=800',
    description: 'Handcrafted full-grain leather tote with reinforced handles.',
    inStock: true
  },
  {
    id: '7',
    name: 'Cargo Utility Pants',
    price: 95,
    category: 'Streetwear',
    image: 'https://images.unsplash.com/photo-1624371414361-e6e0ed26261c?auto=format&fit=crop&q=80&w=800',
    description: 'Multi-pocket canvas pants designed for durability and style.',
    inStock: false
  },
  {
    id: '8',
    name: 'Gold Herringbone Chain',
    price: 130,
    category: 'Accessories',
    image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&q=80&w=800',
    description: '18k gold plated flat chain that catches the light beautifully.',
    inStock: true
  }
];

export const CATEGORIES = ['All', 'Essentials', 'Streetwear', 'Formal', 'Accessories'] as const;
