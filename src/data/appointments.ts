import { Appointment } from '../types';

export const INITIAL_APPOINTMENTS: Appointment[] = [
  {
    id: 'apt-101',
    code: 'VET-2026-001',
    date: '2026-11-10',
    time: '09:00',
    customerName: 'Carolina Mendoza',
    customerPhone: '+57 312 987 6543',
    customerEmail: 'carolina.m@example.com',
    petName: 'Lucas',
    petSpecies: 'Perro',
    petBreed: 'Golden Retriever',
    serviceId: 'consulta-general',
    serviceName: 'Consulta Médica General',
    branchId: 'sede-norte',
    branchName: 'Sede Norte - Calle 127',
    vetId: 'vet-1',
    vetName: 'Dra. Camila Morales',
    status: 'Confirmada',
    notes: 'Revisión anual de vacunación.',
    createdAt: new Date().toISOString()
  }
];