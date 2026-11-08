import { Service } from '../types';

export const INITIAL_SERVICES: Service[] = [
  {
    id: 'consulta-general',
    name: 'Consulta Médica General',
    description: 'Evaluación integral de la salud de tu mascota.',
    category: 'Medicina Preventiva',
    durationMinutes: 30,
    priceEstimate: 75000,
    image: 'https://images.unsplash.com/photo-1628009368231-7bb7cfcb0def?auto=format&fit=crop&q=80&w=800',
    featured: true
  }
];