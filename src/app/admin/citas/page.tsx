'use client';

import { useState, useEffect } from 'react';
import { Search, Filter, RefreshCw, Eye } from 'lucide-react';
import { storageService } from '@/app/servicios/storageService';
import { Appointment, AppointmentStatus } from '@/types';

export default function AppointmentsAdminPage() {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('TODOS');
  const [selectedApt, setSelectedApt] = useState<Appointment | null>(null);

  useEffect(() => {
    setAppointments(storageService.getAppointments());
  }, []);

  const handleStatusChange = (id: string, newStatus: AppointmentStatus) => {
    const updated = storageService.updateAppointmentStatus(id, newStatus);
    setAppointments(updated);
    if (selectedApt && selectedApt.id === id) {
      setSelectedApt({ ...selectedApt, status: newStatus });
    }
  };

  const filtered = appointments.filter((apt) => {
    const matchSearch =
      apt.customerName.toLowerCase().includes(search.toLowerCase()) ||
      apt.petName.toLowerCase().includes(search.toLowerCase()) ||
      apt.code.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === 'TODOS' || apt.status === statusFilter;
    return matchSearch && matchStatus;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-vet-text">Gestión Operativa de Citas</h1>
          <p className="text-xs text-vet-muted mt-1">Administra estados, fechas y detalles clínicos de los pacientes.</p>
        </div>
      </div>

      {/* Buscador y Filtro */}
      <div className="bg-white p-4 rounded-2xl border border-vet-border flex flex-col md:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="w-4 h-4 absolute left-3 top-3 text-vet-muted" />
          <input
            type="text"
            placeholder="Buscar por cliente, mascota o código..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2 rounded-xl border border-vet-border text-xs focus:ring-2 focus:ring-vet-primary"
          />
        </div>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="px-3 py-2 rounded-xl border border-vet-border text-xs focus:ring-2 focus:ring-vet-primary"
        >
          <option value="TODOS">Todos los Estados</option>
          <option value="Pendiente">Pendientes</option>
          <option value="Confirmada">Confirmadas</option>
          <option value="En atención">En Atención</option>
          <option value="Atendida">Atendidas</option>
          <option value="Cancelada">Canceladas</option>
        </select>
      </div>

      {/* Tabla */}
      <div className="bg-white rounded-2xl border border-vet-border overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-vet-text">
            <thead className="bg-vet-bg border-b border-vet-border text-vet-muted font-bold">
              <tr>
                <th className="p-3">Código</th>
                <th className="p-3">Fecha / Hora</th>
                <th className="p-3">Cliente</th>
                <th className="p-3">Mascota</th>
                <th className="p-3">Servicio</th>
                <th className="p-3">Sede</th>
                <th className="p-3">Estado</th>
                <th className="p-3 text-right">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-vet-border">
              {filtered.map((apt) => (
                <tr key={apt.id} className="hover:bg-vet-light/20">
                  <td className="p-3 font-bold text-vet-primary">{apt.code}</td>
                  <td className="p-3 font-medium">{apt.date} <span className="text-vet-muted">@ {apt.time}</span></td>
                  <td className="p-3">
                    <p className="font-semibold">{apt.customerName}</p>
                    <p className="text-vet-muted text-[10px]">{apt.customerPhone}</p>
                  </td>
                  <td className="p-3 font-medium">{apt.petName} ({apt.petSpecies})</td>
                  <td className="p-3">{apt.serviceName}</td>
                  <td className="p-3">{apt.branchName}</td>
                  <td className="p-3">
                    <select
                      value={apt.status}
                      onChange={(e) => handleStatusChange(apt.id, e.target.value as AppointmentStatus)}
                      className="px-2 py-1 rounded-lg border border-vet-border text-[11px] font-bold bg-vet-bg cursor-pointer"
                    >
                      <option value="Pendiente">Pendiente</option>
                      <option value="Confirmada">Confirmada</option>
                      <option value="En atención">En atención</option>
                      <option value="Atendida">Atendida</option>
                      <option value="Cancelada">Cancelada</option>
                    </select>
                  </td>
                  <td className="p-3 text-right">
                    <button
                      onClick={() => setSelectedApt(apt)}
                      className="p-1.5 rounded-lg bg-vet-light text-vet-primary hover:bg-vet-primary hover:text-white transition-all"
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal Ficha de Cita */}
      {selectedApt && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 space-y-4 shadow-2xl border border-vet-border">
            <div className="flex justify-between items-center border-b border-vet-border pb-3">
              <h3 className="font-bold text-vet-text text-base">Ficha de Cita: {selectedApt.code}</h3>
              <button onClick={() => setSelectedApt(null)} className="text-vet-muted hover:text-vet-text">✕</button>
            </div>
            <div className="space-y-2 text-xs text-vet-text">
              <p><strong>Propietario:</strong> {selectedApt.customerName} ({selectedApt.customerPhone})</p>
              <p><strong>Mascota:</strong> {selectedApt.petName} ({selectedApt.petSpecies})</p>
              <p><strong>Servicio:</strong> {selectedApt.serviceName}</p>
              <p><strong>Veterinario Asignado:</strong> {selectedApt.vetName}</p>
              <p><strong>Sede:</strong> {selectedApt.branchName}</p>
              <p><strong>Fecha / Hora:</strong> {selectedApt.date} @ {selectedApt.time}</p>
              <p><strong>Notas:</strong> {selectedApt.notes || 'Sin observaciones adicionales'}</p>
            </div>
            <div className="pt-2 flex justify-end">
              <button
                onClick={() => setSelectedApt(null)}
                className="px-4 py-2 bg-vet-primary text-white text-xs font-semibold rounded-xl"
              >
                Cerrar Ficha
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}