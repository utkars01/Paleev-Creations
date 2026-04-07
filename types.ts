export interface Product {
  id: number;
  name: string;
  price: number;
  category: 'Men' | 'Women' | 'Unisex' | 'Kids';
  image: string;
  description: string;
  rating: number;
  sizes: string[];
}

export interface CartItem extends Product {
  quantity: number;
  selectedSize: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
}

export enum PaymentMethod {
  UPI = 'UPI',
  CARD = 'Credit/Debit Card',
  COD = 'Cash on Delivery',
  NETBANKING = 'Net Banking'
}

export interface Order {
  id: string;
  items: CartItem[];
  total: number;
  date: string;
  paymentMethod: PaymentMethod;
  status: 'Pending' | 'Confirmed';
}