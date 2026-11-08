import { Veterinarian } from '../types';

export const INITIAL_VETERINARIANS: Veterinarian[] = [
  {
    id: 'vet-1',
    name: 'Dra. Camila Morales',
    title: 'M.V. Especialista en Dermatología',
    specialtyId: 'dermatologia',
    specialtyName: 'Dermatología Veterinaria',
    branchIds: ['sede-norte', 'sede-rosales'],
    email: 'cmorales@vetcare-demo.com',
    phone: '+57 310 456 7890',
    avatar: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=400',
    bio: 'Especializada en dermatología canina y felina con más de 10 años de experiencia.',
    yearsExperience: 10
  },
  {
    id: 'vet-2',
    name: 'Dr. Alejandro Restrepo',
    title: 'M.V. Cirujano Ortopedista',
    specialtyId: 'ortopedia',
    specialtyName: 'Ortopedia y Traumatología',
    branchIds: ['sede-norte', 'sede-chico'],
    email: 'arestrepo@vetcare-demo.com',
    phone: '+57 311 234 5678',
    avatar: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=400',
    bio: 'Experto en cirugía reconstructiva articular y traumatología de alta complejidad.',
    yearsExperience: 12
  }
];