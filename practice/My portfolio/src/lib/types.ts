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
  approved?: boolean;
  featured?: boolean;
  source?: 'local' | 'sheet';
}

export type AppRoute = 'home' | 'sanctuary' | 'admin';

export type SheetTab = 'Quotes_Ticker' | 'Books_Library' | 'Sanctuary_Logs' | 'Projects_Shipped' | 'Admin_Config';

export interface QuoteRow {
  id?: string;
  author: string;
  quote: string;
  approved?: boolean;
  featured?: boolean;
  createdAt?: string;
}

export interface BookRow {
  id?: string;
  title: string;
  author: string;
  category?: string;
  status?: string;
  takeaway?: string;
  significance?: string;
  coverUrl?: string;
  readerUrl?: string;
  order?: string | number;
}

export interface SanctuaryLogRow {
  id?: string;
  title: string;
  category?: string;
  description?: string;
  url?: string;
  date?: string;
  image?: string;
}

export interface ProjectRow {
  id?: string;
  name: string;
  url?: string;
  tagline?: string;
  description?: string;
  accent?: string;
  status?: string;
}

export interface AdminConfigRow {
  key: string;
  value: string;
}
