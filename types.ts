
export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  category: string;
  description: string;
  purpose: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

export enum Section {
  HERO = 'hero',
  COLLECTION = 'collection',
  PURPOSE = 'purpose',
  ABOUT = 'about'
}
