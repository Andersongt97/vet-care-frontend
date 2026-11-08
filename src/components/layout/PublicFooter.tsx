import Link from 'next/link';

export default function PublicFooter() {
  return (
    <footer className="bg-white border-t border-vet-border py-8 mt-auto">
      <div className="max-w-7xl mx-auto px-4 text-center text-xs text-vet-muted space-y-2">
        <p className="font-semibold text-vet-text">VetCare © 2026 — Red Hospitalaria Veterinaria (Demostración Frontend)</p>
        <p>Bogotá, Colombia • Sistema de Gestión y Agendamiento</p>
      </div>
    </footer>
  );
}