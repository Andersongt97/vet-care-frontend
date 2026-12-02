'use client';

import { Appointment, Product, InventoryMovement } from '@/types';
import { INITIAL_APPOINTMENTS } from '@/data/appointments';
import { INITIAL_PRODUCTS } from '@/data/products';
import { INITIAL_INVENTORY_MOVEMENTS } from '@/data/inventory';

const KEYS = {
  APPOINTMENTS: 'vetcare_demo_appointments',
  PRODUCTS: 'vetcare_demo_products',
  INVENTORY: 'vetcare_demo_inventory',
};

export const storageService = {
  getAppointments: (): Appointment[] => {
    if (typeof window === 'undefined') return INITIAL_APPOINTMENTS;
    const stored = localStorage.getItem(KEYS.APPOINTMENTS);
    if (!stored) {
      localStorage.setItem(KEYS.APPOINTMENTS, JSON.stringify(INITIAL_APPOINTMENTS));
      return INITIAL_APPOINTMENTS;
    }
    return JSON.parse(stored);
  },

  updateAppointmentStatus: (id: string, status: Appointment['status']): Appointment[] => {
    const list = storageService.getAppointments();
    const updated = list.map((item) => (item.id === id ? { ...item, status } : item));
    localStorage.setItem(KEYS.APPOINTMENTS, JSON.stringify(updated));
    return updated;
  },

  addAppointment: (newApt: Omit<Appointment, 'id' | 'code' | 'createdAt'>): Appointment => {
    const list = storageService.getAppointments();
    const created: Appointment = {
      ...newApt,
      id: `apt-${Date.now()}`,
      code: `VET-2026-${Math.floor(100 + Math.random() * 900)}`,
      createdAt: new Date().toISOString(),
    };
    const updated = [created, ...list];
    localStorage.setItem(KEYS.APPOINTMENTS, JSON.stringify(updated));
    return created;
  },

  getProducts: (): Product[] => {
    if (typeof window === 'undefined') return INITIAL_PRODUCTS;
    const stored = localStorage.getItem(KEYS.PRODUCTS);
    if (!stored) {
      localStorage.setItem(KEYS.PRODUCTS, JSON.stringify(INITIAL_PRODUCTS));
      return INITIAL_PRODUCTS;
    }
    return JSON.parse(stored);
  },

  saveProduct: (product: Product): Product[] => {
    const list = storageService.getProducts();
    const index = list.findIndex((p) => p.id === product.id);
    let updated: Product[];
    if (index >= 0) {
      updated = [...list];
      updated[index] = product;
    } else {
      updated = [product, ...list];
    }
    localStorage.setItem(KEYS.PRODUCTS, JSON.stringify(updated));
    return updated;
  },

  adjustStock: (
    productId: string,
    delta: number,
    type: 'ENTRADA' | 'SALIDA',
    reason: string,
    branchName: string
  ): Product[] => {
    const products = storageService.getProducts();
    const prod = products.find((p) => p.id === productId);
    if (!prod) return products;

    const newStock = type === 'ENTRADA' ? prod.stock + delta : Math.max(0, prod.stock - delta);
    const isAvailable = newStock > 0;

    const updatedProducts = products.map((p) =>
      p.id === productId ? { ...p, stock: newStock, isAvailable } : p
    );
    localStorage.setItem(KEYS.PRODUCTS, JSON.stringify(updatedProducts));

    // Registrar Movimiento
    const movements = storageService.getInventoryMovements();
    const newMovement: InventoryMovement = {
      id: `mov-${Date.now()}`,
      productId: prod.id,
      productName: prod.name,
      branchId: prod.branchId,
      branchName: branchName,
      type: type,
      quantity: delta,
      reason: reason,
      date: new Date().toLocaleString('es-CO'),
      user: 'Usuario Demostración',
    };
    localStorage.setItem(KEYS.INVENTORY, JSON.stringify([newMovement, ...movements]));

    return updatedProducts;
  },

  getInventoryMovements: (): InventoryMovement[] => {
    if (typeof window === 'undefined') return INITIAL_INVENTORY_MOVEMENTS;
    const stored = localStorage.getItem(KEYS.INVENTORY);
    if (!stored) {
      localStorage.setItem(KEYS.INVENTORY, JSON.stringify(INITIAL_INVENTORY_MOVEMENTS));
      return INITIAL_INVENTORY_MOVEMENTS;
    }
    return JSON.parse(stored);
  },

  resetDemoData: () => {
    if (typeof window === 'undefined') return;
    localStorage.setItem(KEYS.APPOINTMENTS, JSON.stringify(INITIAL_APPOINTMENTS));
    localStorage.setItem(KEYS.PRODUCTS, JSON.stringify(INITIAL_PRODUCTS));
    localStorage.setItem(KEYS.INVENTORY, JSON.stringify(INITIAL_INVENTORY_MOVEMENTS));
  },
};
