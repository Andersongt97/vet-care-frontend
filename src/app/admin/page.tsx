'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Calendar, CheckCircle2, Clock, AlertCircle, TrendingUp, Users, ArrowRight } from 'lucide-react';
import { storageService } from '@/app/servicios/storageService';
import { Appointment } from '@/types';

export default function AdminDashboardPage() {
  const [appointments, setAppointments] = useState<Appointment[]>([]);

  useEffect(() => {
    setAppointments(storageService.getAppointments());
  }, []);

  const total = appointments.length;
  const pending = appointments.filter((a) => a.status === 'Pendiente').length;
  const confirmed = appointments.filter((a) => a.status === 'Confirmada').length;
  const inAttention = appointments.filter((a) => a.status === 'En atención').length;
  const attended = appointments.filter((a) => a.status === 'Atendida').length;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-vet-text">Resumen General de Actividad</h1>
        <p className="text-xs text-vet-muted mt-1">Monitoreo en tiempo real de citas, flujo de atención y métricas por sede.</p>
      </div>

      {/* KPI Cards */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-vet-border space-y-2">
          <div className="flex items-center justify-between text-amber-600">
            <Clock className="w-5 h-5" />
            <span className="text-xs font-bold bg-amber-50 px-2 py-0.5 rounded">Pendientes</span>
          </div>
          <p className="text-3xl font-extrabold text-vet-text">{pending}</p>
          <p className="text-xs text-vet-muted">Citas por confirmar</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-vet-border space-y-2">
          <div className="flex items-center justify-between text-blue-600">
            <Calendar className="w-5 h-5" />
            <span className="text-xs font-bold bg-blue-50 px-2 py-0.5 rounded">Confirmadas</span>
          </div>
          <p className="text-3xl font-extrabold text-vet-text">{confirmed}</p>
          <p className="text-xs text-vet-muted">Listas para recepción</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-vet-border space-y-2">
          <div className="flex items-center justify-between text-purple-600">
            <TrendingUp className="w-5 h-5" />
            <span className="text-xs font-bold bg-purple-50 px-2 py-0.5 rounded">En Atención</span>
          </div>
          <p className="text-3xl font-extrabold text-vet-text">{inAttention}</p>
          <p className="text-xs text-vet-muted">En consultorio ahora</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-vet-border space-y-2">
          <div className="flex items-center justify-between text-emerald-600">
            <CheckCircle2 className="w-5 h-5" />
            <span className="text-xs font-bold bg-emerald-50 px-2 py-0.5 rounded">Atendidas</span>
          </div>
          <p className="text-3xl font-extrabold text-vet-text">{attended}</p>
          <p className="text-xs text-vet-muted">Finalizadas con éxito</p>
        </div>
      </div>

      {/* Próximas Citas Tabla Rápida */}
      <div className="bg-white p-6 rounded-2xl border border-vet-border space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-bold text-vet-text text-base">Próximas Citas Agendadas</h2>
          <Link href="/admin/citas" className="text-xs font-semibold text-vet-primary hover:underline flex items-center">
            Ver todas <ArrowRight className="w-3.5 h-3.5 ml-1" />
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-vet-text">
            <thead className="bg-vet-bg border-b border-vet-border text-vet-muted">
              <tr>
                <th className="p-3">Código</th>
                <th className="p-3">Fecha / Hora</th>
                <th className="p-3">Cliente / Mascota</th>
                <th className="p-3">Servicio</th>
                <th className="p-3">Veterinario</th>
                <th className="p-3">Estado</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-vet-border">
              {appointments.slice(0, 5).map((apt) => (
                <tr key={apt.id} className="hover:bg-vet-light/30">
                  <td className="p-3 font-bold">{apt.code}</td>
                  <td className="p-3">{apt.date} @ {apt.time}</td>
                  <td className="p-3">
                    <span className="font-semibold">{apt.customerName}</span>
                    <span className="text-vet-muted block">({apt.petName} - {apt.petSpecies})</span>
                  </td>
                  <td className="p-3">{apt.serviceName}</td>
                  <td className="p-3">{apt.vetName}</td>
                  <td className="p-3">
                    <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-vet-light text-vet-primary">
                      {apt.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}