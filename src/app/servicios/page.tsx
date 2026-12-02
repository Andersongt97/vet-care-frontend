import Link from 'next/link';
import { INITIAL_SERVICES } from '@/data/services';
import { formatPrice } from '@/lib/utils';

export default function ServiciosPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-12 space-y-8">
      <div>
        <h1 className="text-3xl font-extrabold text-vet-text">Nuestros Servicios Veterinarios</h1>
        <p className="text-vet-muted mt-1">Atención médica especializada e integral para tu mascota.</p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {INITIAL_SERVICES.map((s) => (
          <div key={s.id} className="bg-white p-6 rounded-3xl border border-vet-border space-y-4 shadow-sm">
            <img src={s.image} alt={s.name} className="w-full h-44 object-cover rounded-2xl" />
            <span className="text-xs font-bold text-vet-primary bg-vet-light px-3 py-1 rounded-full uppercase">{s.category}</span>
            <h3 className="text-xl font-bold text-vet-text">{s.name}</h3>
            <p className="text-xs text-vet-muted leading-relaxed">{s.description}</p>
            <div className="pt-2 flex justify-between items-center border-t border-vet-border/60">
              <span className="text-xs text-vet-muted">Desde: <strong className="text-vet-text text-sm">{s.priceEstimate > 0
  ? formatPrice(s.priceEstimate)
  : 'Consultar tarifa'}{formatPrice(s.priceEstimate)}</strong></span>
              <Link
  href={
    ['petshop', 'medicamentos'].includes(s.id)
      ? '/productos'
      : `/agendar-cita?servicio=${s.id}`
  }
  className="px-4 py-2 bg-vet-primary text-white text-xs font-bold rounded-xl"
>
  {['petshop', 'medicamentos'].includes(s.id)
    ? 'Ver productos'
    : 'Agendar'}
</Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}