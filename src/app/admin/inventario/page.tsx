'use client';

import { useState, useEffect } from 'react';
import { Plus, Minus, Layers, AlertTriangle } from 'lucide-react';
import { storageService } from '@/app/servicios/storageService';
import { Product, InventoryMovement } from '@/types';

export default function InventoryAdminPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [movements, setMovements] = useState<InventoryMovement[]>([]);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [quantity, setQuantity] = useState<number>(1);
  const [type, setType] = useState<'ENTRADA' | 'SALIDA'>('ENTRADA');
  const [reason, setReason] = useState<string>('Reabastecimiento de bodega');

  useEffect(() => {
    setProducts(storageService.getProducts());
    setMovements(storageService.getInventoryMovements());
  }, []);

  const handleAdjust = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedProduct || quantity <= 0) return;

    const updated = storageService.adjustStock(
      selectedProduct.id,
      quantity,
      type,
      reason,
      'Sede Principal'
    );
    setProducts(updated);
    setMovements(storageService.getInventoryMovements());
    setSelectedProduct(null);
    setQuantity(1);
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-vet-text">Control e Inventario de Insumos</h1>
        <p className="text-xs text-vet-muted mt-1">Simulación de movimientos de entradas, salidas y alertas de stock mínimo.</p>
      </div>

      {/* Tabla de Productos e Inventario */}
      <div className="bg-white rounded-2xl border border-vet-border overflow-hidden shadow-sm">
        <table className="w-full text-left text-xs text-vet-text">
          <thead className="bg-vet-bg border-b border-vet-border font-bold text-vet-muted">
            <tr>
              <th className="p-3">SKU</th>
              <th className="p-3">Producto</th>
              <th className="p-3">Categoría</th>
              <th className="p-3">Stock Actual</th>
              <th className="p-3">Stock Mínimo</th>
              <th className="p-3">Estado</th>
              <th className="p-3 text-right">Ajustar</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-vet-border">
            {products.map((p) => (
              <tr key={p.id} className="hover:bg-vet-light/20">
                <td className="p-3 font-mono text-vet-muted">{p.sku}</td>
                <td className="p-3 font-bold">{p.name}</td>
                <td className="p-3">{p.category}</td>
                <td className="p-3 font-extrabold text-sm">{p.stock}</td>
                <td className="p-3 text-vet-muted">{p.minStock}</td>
                <td className="p-3">
                  {p.stock === 0 ? (
                    <span className="px-2 py-0.5 rounded bg-rose-100 text-rose-800 font-bold">Agotado</span>
                  ) : p.stock <= p.minStock ? (
                    <span className="px-2 py-0.5 rounded bg-amber-100 text-amber-800 font-bold">Bajo Stock</span>
                  ) : (
                    <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 font-bold">Ok</span>
                  )}
                </td>
                <td className="p-3 text-right">
                  <button
                    onClick={() => setSelectedProduct(p)}
                    className="px-3 py-1 bg-vet-primary text-white text-[11px] font-semibold rounded-lg hover:bg-vet-dark"
                  >
                    Movimiento
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Historial de Movimientos */}
      <div className="bg-white p-6 rounded-2xl border border-vet-border space-y-4">
        <h2 className="font-bold text-vet-text text-sm">Últimos Movimientos de Inventario</h2>
        <div className="space-y-2">
          {movements.map((m) => (
            <div key={m.id} className="p-3 rounded-xl bg-vet-bg border border-vet-border flex items-center justify-between text-xs">
              <div>
                <p className="font-bold text-vet-text">{m.productName}</p>
                <p className="text-[10px] text-vet-muted">{m.reason} — {m.date}</p>
              </div>
              <span className={`px-2 py-1 rounded font-bold ${m.type === 'ENTRADA' ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'}`}>
                {m.type === 'ENTRADA' ? '+' : '-'}{m.quantity}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Modal Ajuste */}
      {selectedProduct && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <form onSubmit={handleAdjust} className="bg-white rounded-3xl max-w-md w-full p-6 space-y-4 shadow-2xl border border-vet-border">
            <h3 className="font-bold text-vet-text">Registrar Movimiento: {selectedProduct.name}</h3>
            <div className="space-y-3 text-xs">
              <div>
                <label className="font-semibold text-vet-text">Tipo de Movimiento:</label>
                <select
                  value={type}
                  onChange={(e) => setType(e.target.value as any)}
                  className="w-full p-2 mt-1 border border-vet-border rounded-xl"
                >
                  <option value="ENTRADA">Entrada (Ingreso)</option>
                  <option value="SALIDA">Salida (Venta / Merma)</option>
                </select>
              </div>
              <div>
                <label className="font-semibold text-vet-text">Cantidad:</label>
                <input
                  type="number"
                  min="1"
                  value={quantity}
                  onChange={(e) => setQuantity(Number(e.target.value))}
                  className="w-full p-2 mt-1 border border-vet-border rounded-xl"
                />
              </div>
              <div>
                <label className="font-semibold text-vet-text">Motivo / Observación:</label>
                <input
                  type="text"
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  className="w-full p-2 mt-1 border border-vet-border rounded-xl"
                />
              </div>
            </div>
            <div className="flex gap-2 pt-2">
              <button
                type="button"
                onClick={() => setSelectedProduct(null)}
                className="w-1/2 py-2 border border-vet-border rounded-xl text-xs font-semibold"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="w-1/2 py-2 bg-vet-primary text-white text-xs font-bold rounded-xl"
              >
                Guardar Ajuste
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}