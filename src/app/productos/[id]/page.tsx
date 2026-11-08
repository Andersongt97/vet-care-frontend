'use client';

import { useParams } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, MessageSquare, Shield, Truck, CheckCircle2, AlertTriangle } from 'lucide-react';
import { INITIAL_PRODUCTS } from '@/data/products';
import { formatPrice } from '@/lib/utils';

export default function ProductDetailPage() {
  const params = useParams();
  const id = params.id as string;
  const product = INITIAL_PRODUCTS.find((p) => p.id === id) || INITIAL_PRODUCTS[0];

  const whatsappMsg = encodeURIComponent(
    `Hola VetCare Demostración, estoy interesado en adquirir el producto: ${product.name} (SKU: ${product.sku}). ¿Tienen disponibilidad en sede?`
  );
  const whatsappUrl = `https://wa.me/573000000000?text=${whatsappMsg}`;

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <Link href="/productos" className="inline-flex items-center text-sm font-semibold text-vet-primary hover:underline">
        <ArrowLeft className="w-4 h-4 mr-1.5" /> Volver al catálogo
      </Link>

      <div className="bg-white rounded-3xl border border-vet-border p-6 md:p-8 grid md:grid-cols-2 gap-8 shadow-sm">
        <div className="rounded-2xl overflow-hidden border border-vet-border bg-vet-bg">
          <img src={product.image} alt={product.name} className="w-full h-80 md:h-full object-cover" />
        </div>

        <div className="space-y-6 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <span className="text-xs font-semibold text-vet-primary bg-vet-light px-3 py-1 rounded-full uppercase">
                {product.category}
              </span>
              <span className="text-xs text-vet-muted">SKU: {product.sku}</span>
            </div>

            <h1 className="text-2xl md:text-3xl font-bold text-vet-text">{product.name}</h1>
            <p className="text-3xl font-extrabold text-vet-primary">{formatPrice(product.price)}</p>
            <p className="text-sm text-vet-muted leading-relaxed">{product.description}</p>

            <div className="p-4 rounded-xl bg-vet-bg border border-vet-border space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="text-vet-muted">Especie indicada:</span>
                <span className="font-semibold text-vet-text">{product.targetSpecies}</span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-vet-muted">Disponibilidad en sede:</span>
                <span className={`font-semibold ${product.isAvailable ? 'text-emerald-700' : 'text-rose-700'}`}>
                  {product.isAvailable ? `En Stock (${product.stock} unidades)` : 'Agotado'}
                </span>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            {product.isAvailable ? (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center py-3.5 px-6 rounded-xl bg-emerald-600 text-white font-bold hover:bg-emerald-700 transition-all shadow-md"
              >
                <MessageSquare className="w-5 h-5 mr-2" /> Consultar disponibilidad por WhatsApp
              </a>
            ) : (
              <button disabled className="w-full py-3.5 px-6 rounded-xl bg-gray-200 text-gray-500 font-bold cursor-not-allowed">
                Producto Temporalmente Agotado
              </button>
            )}
            <p className="text-center text-xs text-vet-muted">
              * Demostración frontend: Enlace simulado a número de atención.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}