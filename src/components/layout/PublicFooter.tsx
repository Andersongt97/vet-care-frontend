'use client';

import { usePathname } from "next/navigation";
import Image from 'next/image';
import {
  FaInstagram,
  FaTiktok,
  FaWhatsapp
} from 'react-icons/fa6';

const socialLinks = [
  {
    name: 'Instagram',
    url: 'https://www.instagram.com/poker.petspa?psln=dTE1bzFvdTBqYml6',
    icon: FaInstagram,
  },
  {
    name: 'TikTok',
    url: 'https://www.tiktok.com/@poker.petspa?_r=1&_t=ZS-9BNlXAP7ISU',
    icon: FaTiktok,
  },
    {
    name: 'WhatsApp',
    url: ' ',
    icon: FaWhatsapp,
  },

];

export default function PublicFooter() {
  const pathname = usePathname();

  if (pathname.startsWith('/admin')) {
    return null;}
  return (
    <footer className="bg-white border-t border-vet-border py-8 mt-auto">

      <div className="max-w-7xl mx-auto px-4 text-center text-xs text-vet-muted space-y-2">

        {/* Nombre de la veterinaria */}
        <div className="flex justify-center mb-3">
          <Image
            src="/logo-poker-vet.png"
            alt="Logotipo POKER-VET"
            width={85}
            height={85}
            className="object-contain"
          />
        </div>
        <p className="font-semibold text-vet-text">
          POKER-VET © 2026 — Animal World II
        </p>

        {/* Ubicación */}
        <p>
          Bogotá, Colombia • Sistema de Gestión y Agendamiento
        </p>

        {/* Redes sociales */}
        <div className="flex justify-center items-center gap-4 pt-5">

          {socialLinks.map(({ name, url, icon: Icon }) => (

            <a
              key={name}
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Visitar ${name} de POKER-VET`}
              title={name}
              className="w-11 h-11 rounded-full bg-vet-light
                         text-vet-primary flex items-center
                         justify-center hover:bg-vet-primary
                         hover:text-white transition-all
                         hover:-translate-y-1"
            >
              <Icon size={20} />
            </a>

          ))}

        </div>

      </div>

    </footer>
  );
}