export interface Profile {
  id: string;
  name: string | null;
  email: string | null;
  role: 'user' | 'admin';
  has_access: boolean;
}

export interface Order {
  id: string;
  user_id: string;
  payment_id: string;
  status: 'pending' | 'approved' | 'refunded' | 'cancelled';
  created_at: string;
  expires_at: string | null; // For the 7-day logic visualization
  amount: number;
}

export interface Product {
  title: string;
  price: number;
}