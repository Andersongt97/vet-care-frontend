import Link from 'next/link';
import { INITIAL_BRANCHES } from '@/data/branches';
import { MapPin, Phone, Clock } from 'lucide-react';

export default function SedesPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-12 space-y-8">
      <div>
        <h1 className="text-3xl font-extrabold text-vet-text">Nuestras Sedes</h1>
        <p className="text-vet-muted mt-1">Instalaciones de primer nivel equipadas para cualquier eventualidad.</p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {INITIAL_BRANCHES.map((b) => (
          <div key={b.id} className="bg-white p-6 rounded-3xl border border-vet-border space-y-4 shadow-sm">
            <img src={b.image} alt={b.name} className="w-full h-44 object-cover rounded-2xl" />
            <h3 className="text-xl font-bold text-vet-text">{b.name}</h3>
            <p className="text-xs text-vet-muted flex items-start"><MapPin className="w-4 h-4 mr-1 text-vet-primary shrink-0" />{b.address}</p>
            <p className="text-xs text-vet-muted flex items-center"><Phone className="w-4 h-4 mr-1 text-vet-primary shrink-0" />{b.phone}</p>
            <p className="text-xs text-vet-dark bg-vet-light p-2.5 rounded-xl font-medium"><Clock className="w-3.5 h-3.5 inline mr-1" />{b.hours}</p>
            <Link href={`/agendar-cita?sede=${b.id}`} className="block text-center w-full py-2.5 bg-vet-primary text-white text-xs font-bold rounded-xl">Agendar en esta sede</Link>
          </div>
        ))}
      </div>
    </div>
  );
}