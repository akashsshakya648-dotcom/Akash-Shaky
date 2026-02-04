
export interface Product {
  id: string;
  name: string;
  price: number;
  category: 'Essentials' | 'Streetwear' | 'Formal' | 'Accessories';
  image: string;
  description: string;
  inStock: boolean;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}
