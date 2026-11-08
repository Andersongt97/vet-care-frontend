
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import {
  CalendarPlus,
  ClipboardList,
  LayoutDashboard,
  Menu,
  X,
  HeartPulse,
} from 'lucide-react';

const links = [
  { href: '/', label: 'Inicio' },
  { href: '/especialidades', label: 'Especialidades' },
  { href: '/servicios', label: 'Servicios' },
  { href: '/sedes', label: 'Dónde estamos' },
  { href: '/productos', label: 'Productos' },
];

export default function PublicNavbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  // El administrador tendrá su propio navegador.
  if (pathname.startsWith('/admin')) return null;

  const isActive = (href: string) =>
    href === '/'
      ? pathname === '/'
      : pathname === href || pathname.startsWith(href + '/');

  return (
    <header className="sticky top-0 z-50 border-b border-vet-border bg-white shadow-sm">
      <div className="bg-vet-dark px-4 py-2 text-center text-xs font-medium text-white">
        Atención veterinaria · Cuidamos a quienes más amas
      </div>

      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 lg:px-8">
        <Link
          href="/"
          onClick={() => setOpen(false)}
          className="flex shrink-0 items-center gap-2"
        >
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-vet-primary text-white">
            <HeartPulse size={24} />
          </span>
          <span className="text-xl font-extrabold text-vet-dark">
            VetCare
          </span>
        </Link>

        <nav
          aria-label="Navegación principal"
          className="hidden items-center gap-5 xl:flex"
        >
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={isActive(link.href) ? 'page' : undefined}
              className={`text-sm font-semibold transition-colors ${
                isActive(link.href)
                  ? 'text-vet-primary'
                  : 'text-vet-muted hover:text-vet-primary'
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 xl:flex">
          <Link
            href="/mis-citas"
            className="flex items-center gap-2 rounded-xl border border-vet-border px-3 py-2.5 text-sm font-semibold hover:bg-vet-light"
          >
            <ClipboardList size={17} />
            Mis citas
          </Link>

          <Link
            href="/admin"
            className="flex items-center gap-2 text-sm font-medium text-vet-muted hover:text-vet-primary"
          >
            <LayoutDashboard size={17} />
            Administración
          </Link>

          <Link
            href="/agendar-cita"
            className="flex items-center gap-2 rounded-xl bg-vet-primary px-4 py-3 text-sm font-bold text-white hover:bg-vet-dark"
          >
            <CalendarPlus size={18} />
            Agendar cita
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={open}
          aria-controls="menu-movil"
          className="rounded-lg border border-vet-border p-2 xl:hidden"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {open && (
        <nav
          id="menu-movil"
          aria-label="Navegación móvil"
          className="space-y-1 border-t border-vet-border bg-white px-4 py-4 xl:hidden"
        >
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className={`block rounded-lg px-4 py-3 text-sm font-semibold ${
                isActive(link.href)
                  ? 'bg-vet-light text-vet-primary'
                  : 'text-vet-text hover:bg-vet-light'
              }`}
            >
              {link.label}
            </Link>
          ))}

          <div className="my-3 border-t border-vet-border" />

          <Link
            href="/agendar-cita"
            onClick={() => setOpen(false)}
            className="flex items-center gap-2 rounded-xl bg-vet-primary px-4 py-3 font-semibold text-white"
          >
            <CalendarPlus size={18} />
            Agendar cita
          </Link>

          <Link
            href="/mis-citas"
            onClick={() => setOpen(false)}
            className="flex items-center gap-2 rounded-lg px-4 py-3 text-sm font-semibold"
          >
            <ClipboardList size={18} />
            Consultar mis citas
          </Link>

          <Link
            href="/admin"
            onClick={() => setOpen(false)}
            className="flex items-center gap-2 rounded-lg px-4 py-3 text-sm font-semibold"
          >
            <LayoutDashboard size={18} />
            Administración de tienda
          </Link>
        </nav>
      )}
    </header>
  );
}
