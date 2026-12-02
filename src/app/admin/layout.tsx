'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, Calendar, ClipboardList, Package, Layers, MapPin, Users, LogOut, ShieldAlert } from 'lucide-react';
import { storageService } from '@/app/servicios/storageService';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  const navItems = [
    { href: '/admin', label: 'Dashboard', icon: LayoutDashboard },
    { href: '/admin/citas', label: 'Gestión Citas', icon: ClipboardList },
    { href: '/admin/agenda', label: 'Agenda / Calendario', icon: Calendar },
    { href: '/admin/inventario', label: 'Inventario Sede', icon: Layers },
  ];

  return (
    <div className="min-h-screen bg-vet-bg flex">
      {/* Sidebar Desktop */}
      <aside className="w-64 bg-white border-r border-vet-border flex flex-col justify-between hidden md:flex shrink-0">
        <div className="p-6 space-y-6">
          <Link href="/admin" className="flex items-center gap-3">
            <Image
              src="/logo-poker-vet.png"
              alt="POKER-VET"
              width={48}
              height={48}
              className="object-contain"
            />
            <div className="flex flex-col">
              <span className="font-bold text-vet-text text-lg">
                POKER-VET
              </span>
              <span className="text-xs text-vet-muted">
                Administración
              </span>
            </div>
          </Link>

          <nav className="space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center space-x-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                    isActive
                      ? 'bg-vet-primary text-white shadow-sm'
                      : 'text-vet-muted hover:bg-vet-light hover:text-vet-text'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="p-4 border-t border-vet-border space-y-3">
          <button
            onClick={() => {
              if (confirm('¿Deseas restablecer los datos simulados iniciales?')) {
                storageService.resetDemoData();
                window.location.reload();
              }
            }}
            className="w-full flex items-center justify-center space-x-2 px-3 py-2 rounded-xl text-xs font-semibold text-amber-700 bg-amber-50 hover:bg-amber-100 transition-all border border-amber-200"
          >
            <ShieldAlert className="w-4 h-4" />
            <span>Restablecer Demo</span>
          </button>

          <Link
            href="/"
            className="flex items-center justify-center space-x-2 w-full py-2 rounded-xl text-xs font-semibold text-vet-muted hover:bg-vet-light"
          >
            <LogOut className="w-4 h-4" />
            <span>Ir al Sitio Público</span>
          </Link>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="bg-white border-b border-vet-border px-6 py-4 flex items-center justify-between">
          <div className="text-sm font-bold text-vet-text">
            Panel Operativo Veterinario
          </div>
          <div className="flex items-center space-x-3">
            <span className="text-xs bg-vet-light text-vet-primary px-3 py-1 rounded-full font-semibold">
              Dr. Alejandro Restrepo (Sede Norte)
            </span>
          </div>
        </header>

        <main className="p-6 md:p-8 flex-1 overflow-y-auto">{children}</main>
      </div>
    </div>
  );
}