import type { Metadata } from 'next';
import './globals.css';
import PublicNavbar from '@/components/layout/PublicNavbar';
import PublicFooter from '@/components/layout/PublicFooter';

export const metadata: Metadata = {
  title: 'POKER-VET | Animal World II',
  description: 'Consultorio veterinario POKER-VET Animal World II. Servicios, agendamiento de citas, cuidado de mascotas y Petshop.',
  icons: {
    icon: '/logo-poker-vet.png',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body className="bg-vet-bg text-vet-text min-h-screen flex flex-col justify-between antialiased">
        <PublicNavbar />
        <main className="flex-1">{children}</main>
        <PublicFooter />
      </body>
    </html>
  );
}