'use client';

import { useState, useEffect } from 'react';
import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';
import timeGridPlugin from '@fullcalendar/timegrid';
import interactionPlugin from '@fullcalendar/interaction';
import { storageService } from '@/app/servicios/storageService';
import { Appointment } from '@/types';

export default function AgendaCalendarPage() {
  const [events, setEvents] = useState<any[]>([]);
  const [selectedApt, setSelectedApt] = useState<Appointment | null>(null);

  useEffect(() => {
    const list = storageService.getAppointments();
    const formatted = list.map((apt) => ({
      id: apt.id,
      title: `${apt.petName} (${apt.serviceName})`,
      start: `${apt.date}T${apt.time}:00`,
      backgroundColor: apt.status === 'Atendida' ? '#105B4D' : apt.status === 'En atención' ? '#E9A23B' : '#16856B',
      extendedProps: apt,
    }));
    setEvents(formatted);
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-vet-text">Agenda Visual de Consultorios</h1>
        <p className="text-xs text-vet-muted mt-1">Calendario de programación con sincronización directa a la base local de citas.</p>
      </div>

      <div className="bg-white p-6 rounded-2xl border border-vet-border shadow-sm text-xs">
        <FullCalendar
          plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
          initialView="timeGridWeek"
          headerToolbar={{
            left: 'prev,next today',
            center: 'title',
            right: 'dayGridMonth,timeGridWeek,timeGridDay',
          }}
          events={events}
          eventClick={(info) => {
            setSelectedApt(info.event.extendedProps as Appointment);
          }}
          height="650px"
          locale="es"
        />
      </div>

      {selectedApt && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 space-y-4 shadow-2xl">
            <h3 className="font-bold text-vet-text">Detalle de Cita: {selectedApt.code}</h3>
            <div className="text-xs space-y-1.5 text-vet-text">
              <p><strong>Mascota:</strong> {selectedApt.petName} ({selectedApt.petSpecies})</p>
              <p><strong>Cliente:</strong> {selectedApt.customerName}</p>
              <p><strong>Servicio:</strong> {selectedApt.serviceName}</p>
              <p><strong>Hora:</strong> {selectedApt.time}</p>
              <p><strong>Estado:</strong> {selectedApt.status}</p>
            </div>
            <button
              onClick={() => setSelectedApt(null)}
              className="w-full py-2 bg-vet-primary text-white text-xs font-semibold rounded-xl"
            >
              Cerrar
            </button>
          </div>
        </div>
      )}
    </div>
  );
}