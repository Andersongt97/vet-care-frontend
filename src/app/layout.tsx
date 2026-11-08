import type { Metadata } from 'next';
import './globals.css';
import PublicNavbar from '@/components/layout/PublicNavbar';
import PublicFooter from '@/components/layout/PublicFooter';

export const metadata: Metadata = {
  title: 'VetCare - Red Hospitalaria Veterinaria',
  description: 'Aplicación web de gestión veterinaria',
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