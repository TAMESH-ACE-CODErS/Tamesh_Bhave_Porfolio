export interface Inquiry {
  id: string;
  name: string;
  email: string;
  phone: string;
  budget: string;
  message: string;
  createdAt: string;
}

export interface Quote {
  id: string;
  author: string;
  quote: string;
  createdAt: string;
}

export type AppRoute = 'home' | 'sanctuary' | 'admin';
