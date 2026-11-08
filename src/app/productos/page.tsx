'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { Search, Filter, ShoppingBag, CheckCircle, XCircle } from 'lucide-react';
import { INITIAL_PRODUCTS } from '@/data/products';
import { ProductCategory, Species } from '@/types';
import { formatPrice } from '@/lib/utils';

export default function ProductsPage() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<string>('TODAS');
  const [species, setSpecies] = useState<string>('TODAS');
  const [sortBy, setSortBy] = useState<'asc' | 'desc'>('asc');

  const filteredProducts = useMemo(() => {
    return INITIAL_PRODUCTS.filter((prod) => {
      const matchSearch = prod.name.toLowerCase().includes(search.toLowerCase()) ||
                          prod.description.toLowerCase().includes(search.toLowerCase());
      const matchCategory = category === 'TODAS' || prod.category === category;
      const matchSpecies = species === 'TODAS' || prod.targetSpecies === species || prod.targetSpecies === 'Todas';
      return matchSearch && matchCategory && matchSpecies;
    }).sort((a, b) => (sortBy === 'asc' ? a.price - b.price : b.price - a.price));
  }, [search, category, species, sortBy]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-vet-text">Catálogo de Productos Veterinarios</h1>
        <p className="text-vet-muted mt-1">Alimentos especializados, suplementos y accesorios recomendados por veterinarios.</p>
      </div>

      {/* Barra de Búsqueda y Filtros */}
      <div className="bg-white p-6 rounded-2xl border border-vet-border space-y-4 shadow-sm">
        <div className="grid md:grid-cols-4 gap-4">
          <div className="relative md:col-span-1">
            <Search className="w-5 h-5 absolute left-3 top-3 text-vet-muted" />
            <input
              type="text"
              placeholder="Buscar producto..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-vet-border focus:ring-2 focus:ring-vet-primary text-sm"
            />
          </div>

          <div>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl border border-vet-border text-sm focus:ring-2 focus:ring-vet-primary"
            >
              <option value="TODAS">Todas las Categorías</option>
              <option value="Alimentos">Alimentos</option>
              <option value="Higiene">Higiene</option>
              <option value="Juguetes">Juguetes</option>
              <option value="Accesorios">Accesorios</option>
              <option value="Salud y cuidado">Salud y cuidado</option>
            </select>
          </div>

          <div>
            <select
              value={species}
              onChange={(e) => setSpecies(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl border border-vet-border text-sm focus:ring-2 focus:ring-vet-primary"
            >
              <option value="TODAS">Todas las Especies</option>
              <option value="Perro">Perros</option>
              <option value="Gato">Gatos</option>
              <option value="Aves">Aves</option>
            </select>
          </div>

          <div>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as 'asc' | 'desc')}
              className="w-full px-3 py-2.5 rounded-xl border border-vet-border text-sm focus:ring-2 focus:ring-vet-primary"
            >
              <option value="asc">Precio: Menor a Mayor</option>
              <option value="desc">Precio: Mayor a Menor</option>
            </select>
          </div>
        </div>
      </div>

      {/* Grid de Productos */}
      {filteredProducts.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-2xl border border-vet-border space-y-3">
          <ShoppingBag className="w-12 h-12 text-vet-muted mx-auto" />
          <p className="text-lg font-semibold text-vet-text">No se encontraron productos</p>
          <p className="text-sm text-vet-muted">Intenta ajustando los filtros o el término de búsqueda.</p>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((product) => (
            <div key={product.id} className="bg-white rounded-2xl border border-vet-border overflow-hidden flex flex-col justify-between hover:shadow-md transition-all">
              <div>
                <div className="relative">
                  <img src={product.image} alt={product.name} className="w-full h-48 object-cover" />
                  <span className={`absolute top-3 right-3 px-2.5 py-1 rounded-full text-xs font-semibold flex items-center ${
                    product.isAvailable ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'
                  }`}>
                    {product.isAvailable ? <CheckCircle className="w-3.5 h-3.5 mr-1" /> : <XCircle className="w-3.5 h-3.5 mr-1" />}
                    {product.isAvailable ? 'Disponible' : 'Agotado'}
                  </span>
                </div>
                <div className="p-5 space-y-2">
                  <div className="flex items-center justify-between text-xs text-vet-muted">
                    <span>{product.category}</span>
                    <span className="font-medium bg-vet-light text-vet-dark px-2 py-0.5 rounded">{product.targetSpecies}</span>
                  </div>
                  <h3 className="font-bold text-vet-text line-clamp-1">{product.name}</h3>
                  <p className="text-xs text-vet-muted line-clamp-2">{product.description}</p>
                </div>
              </div>
              <div className="p-5 pt-0 flex items-center justify-between border-t border-vet-border/50 mt-4">
                <span className="text-lg font-extrabold text-vet-text">{formatPrice(product.price)}</span>
                <Link
                  href={`/productos/${product.id}`}
                  className="px-4 py-2 rounded-xl bg-vet-primary text-white text-xs font-semibold hover:bg-vet-dark transition-all"
                >
                  Ver Detalle
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}