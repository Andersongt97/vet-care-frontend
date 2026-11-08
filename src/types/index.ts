export type Species = 'Perro' | 'Gato' | 'Aves' | 'Pequeños Mamíferos' | 'Todas';

export type ProductCategory = 'Alimentos' | 'Higiene' | 'Juguetes' | 'Accesorios' | 'Salud y cuidado';

export type AppointmentStatus = 'Pendiente' | 'Confirmada' | 'En atención' | 'Atendida' | 'Cancelada' | 'No asistió';

export interface Branch {
  id: string;
  name: string;
  address: string;
  phone: string;
  email: string;
  hours: string;
  city: string;
  image: string;
  description: string;
  isMain?: boolean;
}

export interface Service {
  id: string;
  name: string;
  description: string;
  category: string;
  durationMinutes: number;
  priceEstimate: number;
  image: string;
  featured?: boolean;
}

export interface Specialty {
  id: string;
  name: string;
  description: string;
  image: string;
  vetCount: number;
}

export interface Veterinarian {
  id: string;
  name: string;
  title: string;
  specialtyId: string;
  specialtyName: string;
  branchIds: string[];
  email: string;
  phone: string;
  avatar: string;
  bio: string;
  yearsExperience: number;
}

export interface Product {
  id: string;
  sku: string;
  name: string;
  description: string;
  category: ProductCategory;
  targetSpecies: Species;
  price: number;
  image: string;
  stock: number;
  minStock: number;
  branchId: string;
  isAvailable: boolean;
}

export interface Appointment {
  id: string;
  code: string;
  date: string; // YYYY-MM-DD
  time: string; // HH:mm
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  petName: string;
  petSpecies: Species;
  petBreed?: string;
  serviceId: string;
  serviceName: string;
  branchId: string;
  branchName: string;
  vetId: string;
  vetName: string;
  status: AppointmentStatus;
  notes?: string;
  createdAt: string;
}

export interface InventoryMovement {
  id: string;
  productId: string;
  productName: string;
  branchId: string;
  branchName: string;
  type: 'ENTRADA' | 'SALIDA';
  quantity: number;
  reason: string;
  date: string;
  user: string;
}