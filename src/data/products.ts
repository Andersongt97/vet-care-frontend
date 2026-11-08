import { Product } from '../types';

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'prod-1',
    sku: 'ALI-ROY-CAN-01',
    name: 'Royal Canin Medium Adult',
    description: 'Alimento seco super premium para perros adultos de razas medianas.',
    category: 'Alimentos',
    targetSpecies: 'Perro',
    price: 185000,
    image: 'https://images.unsplash.com/photo-1589924691995-400dc9ecc119?auto=format&fit=crop&q=80&w=600',
    stock: 24,
    minStock: 5,
    branchId: 'sede-norte',
    isAvailable: true
  },
  {
    id: 'prod-2',
    sku: 'HIG-CHAM-DERM-03',
    name: 'Champú Hipoalergénico Avena 500ml',
    description: 'Fórmula suave con pH balanceado ideal para pieles sensibles o alérgicas.',
    category: 'Higiene',
    targetSpecies: 'Todas',
    price: 48000,
    image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&q=80&w=600',
    stock: 18,
    minStock: 4,
    branchId: 'sede-norte',
    isAvailable: true
  }
];