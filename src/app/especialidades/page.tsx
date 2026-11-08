
import Link from 'next/link';
import { INITIAL_SPECIALTIES } from '@/data/specialties';
import { ArrowRight, Stethoscope } from 'lucide-react';

export default function EspecialidadesPage() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-12">
      <div className="mb-10 text-center">
        <Stethoscope
          size={36}
          className="mx-auto mb-4 text-vet-primary"
        />
        <h1 className="text-3xl font-bold text-vet-dark">
          Nuestras especialidades
        </h1>
        <p className="mt-3 text-vet-muted">
          Atención especializada para el bienestar de tu mascota.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {INITIAL_SPECIALTIES.map((specialty) => (
          <article
            key={specialty.id}
            className="overflow-hidden rounded-2xl border border-vet-border bg-white shadow-sm transition-shadow hover:shadow-md"
          >
            <img
              src={specialty.image}
              alt={specialty.name}
              className="h-52 w-full object-cover"
            />

            <div className="space-y-4 p-6">
              <h2 className="text-xl font-bold text-vet-dark">
                {specialty.name}
              </h2>

              <p className="text-sm text-vet-muted">
                {specialty.description}
              </p>

              <p className="text-xs font-medium text-vet-primary">
                {specialty.vetCount} especialistas
              </p>

              <Link
                href="/agendar-cita"
                className="inline-flex items-center gap-2 font-semibold text-vet-primary hover:underline"
              >
                Agendar consulta
                <ArrowRight size={16} />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}
