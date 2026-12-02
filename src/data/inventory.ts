import { InventoryMovement } from '../types';

export const INITIAL_INVENTORY_MOVEMENTS: InventoryMovement[] = [
  {
    id: 'mov-1',
    productId: 'prod-1',
    productName: 'Royal Canin Medium Adult',
    branchId: 'sede-norte',
    branchName: 'Sede Norte - Calle 127',
    type: 'ENTRADA',
    quantity: 15,
    reason: 'Reabastecimiento de proveedor',
    date: '2026-11-01 10:30',
    user: 'Admin POKER-VET'
  }
];