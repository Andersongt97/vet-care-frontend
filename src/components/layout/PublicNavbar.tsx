
'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import {
  CalendarPlus,
  ClipboardList,
  Menu,
  X,
} from 'lucide-react';
import { FaInstagram, FaTiktok, FaWhatsapp } from 'react-icons/fa';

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
      
    <div className="bg-gradient-to-r from-sky-500 to-blue-700 text-white">
      <div className="mx-auto max-w-7xl px-4 py-2 lg:px-8 flex flex-wrap items-center justify-between gap-3">

        <span className="text-xs font-medium">
          Atención veterinaria · Cuidamos a quienes más amas
        </span>

        <div className="flex items-center gap-4">
          <span className="hidden sm:inline text-xs">
            Síguenos:
          </span>

          <a
            href="https://www.instagram.com/poker.petspa?psln=dTE1bzFvdTBqYml6"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram de POKER-VET"
            className="hover:text-vet-accent transition-colors"
          >
            <FaInstagram size={19} />
          </a>

          <a
            href="https://www.tiktok.com/@poker.petspa?_r=1&_t=ZS-9BNlXAP7ISU"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="TikTok de POKER-VET"
            className="hover:text-vet-accent transition-colors"
          >
            <FaTiktok size={19} />
          </a>

          <a
            href=" "
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Whatsapp de POKER-VET"
            className="hover:text-vet-accent transition-colors"
          >
            <FaWhatsapp size={19} />
          </a>

        </div>

      </div>
    </div>


<div className="mx-auto flex max-w-[1500px] min-h-[95px] xl:min-h-[155px] items-center justify-between gap-3 px-4 py-3 lg:px-8">
        <Link
          href="/"
          onClick={() => setOpen(false)}
          className="flex shrink-0 items-center gap-3 xl:gap-4"
        >
          
<Image
  src="/logo-poker-vet.png"
  alt="POKER-VET Animal World II"
  width={140}
  height={140}
  priority
  className=" 
    h-[76px] w-[76px]
    sm:h-[100px] sm:w-[100px]
    xl:h-[140px] xl:w-[140px]
    rounded-full
    object-contain
    shrink-0
  "
/>


<div className="flex flex-col min-w-0">
  <span className="
    text-lg
    sm:text-xl
    xl:text-2xl
    font-black
    tracking-tight
    text-vet-primary
    whitespace-nowrap
  ">
    POKER-VET
  </span>

  <span className="
    text-xs
    sm:text-sm
    xl:text-base
    font-bold
    text-vet-dark
    whitespace-nowrap
  ">
    Animal World II
  </span>
</div>


        </Link>

        <nav
          aria-label="Navegación principal"
          className="hidden items-center gap-4 2xl:gap-6 xl:flex"
        >
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={isActive(link.href) ? 'page' : undefined}
              className={`text-base 2xl:text-lg font-bold whitespace-nowrap transition-colors ${
                isActive(link.href)
                  ? 'text-vet-primary'
                  : 'text-vet-muted hover:text-vet-primary'
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden shrink-0 items-center gap-2 2xl:gap-3 xl:flex">
          <Link
            href="/mis-citas"
            className="flex items-center gap-2 rounded-xl border border-vet-border px-3 py-2.5 text-sm font-semibold hover:bg-vet-light"
          >
            <ClipboardList size={17} />
            Mis citas
          </Link>

          <Link
            href="/agendar-cita"
            className="flex items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-vet-primary px-4 py-3 text-sm font-bold text-white transition-colors hover:bg-vet-dark"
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

        </nav>
      )}
    </header>
  );
}
