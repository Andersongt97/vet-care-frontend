import { Specialty } from '../types';

export const INITIAL_SPECIALTIES: Specialty[] = [
  {
    id: 'dermatologia',
    name: 'Dermatología Veterinaria',
    description: 'Diagnóstico y tratamiento de alergias, infecciones cutáneas y otitis.',
    image: 'https://images.unsplash.com/photo-1548767797-d8c844163c4c?auto=format&fit=crop&q=80&w=800',
    vetCount: 3
  },
  {
    id: 'ortopedia',
    name: 'Ortopedia y Traumatología',
    description: 'Tratamiento de fracturas, luxaciones y problemas articulares.',
    image: 'https://images.unsplash.com/photo-1530497610245-94d3c16cda28?auto=format&fit=crop&q=80&w=800',
    vetCount: 2
  }
];