export type ViewState = 'dashboard' | 'users' | 'content' | 'settings' | 'drivers' | 'marketplace' | 'bookings' | 'customer_booking' | 'driver_app';

export interface Booking {
  id: string;
  customerName: string;
  origin: string;
  destination: string;
  time: string;
  status: 'pending' | 'confirmed' | 'in-progress' | 'completed' | 'cancelled';
  driverId?: string;
  driverName?: string;
  price: number;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  status: 'active' | 'draft' | 'archived';
  stock: number;
  sales: number;
}

export interface Driver {
  id: string;
  name: string;
  phone: string;
  vehicle: string;
  licensePlate: string;
  status: 'available' | 'on-trip' | 'offline';
  rating: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'super_admin' | 'ops' | 'user' | 'driver';
  status: 'active' | 'inactive';
  lastLogin: string;
  vehicle?: string;
  licensePlate?: string;
}

export interface ContentItem {
  id: string;
  title: string;
  type: 'article' | 'video' | 'page';
  status: 'published' | 'draft' | 'archived';
  author: string;
  createdAt: string;
  views: number;
}
