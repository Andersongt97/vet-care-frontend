'use client';

import { useState } from 'react';
import { Check, Calendar as CalendarIcon, MapPin, User, Stethoscope, Clock, CheckCircle2 } from 'lucide-react';
import { INITIAL_BRANCHES } from '@/data/branches';
import { INITIAL_SERVICES } from '@/data/services';
import { INITIAL_VETERINARIANS } from '@/data/veterinarians';
import { storageService } from '@/app/servicios/storageService';

export default function BookingWizardPage() {
  const [step, setStep] = useState<number>(1);
  const [selectedBranch, setSelectedBranch] = useState(INITIAL_BRANCHES[0].id);
  const [selectedService, setSelectedService] = useState('consulta-general');
  const [selectedVet, setSelectedVet] = useState(INITIAL_VETERINARIANS[0].id);
  const [date, setDate] = useState(() => new Date().toLocaleDateString('en-CA'));
  const [time, setTime] = useState('10:00');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [petName, setPetName] = useState('');
  const [petSpecies, setPetSpecies] = useState<'Perro' | 'Gato' | 'Aves'>('Perro');
  const [submitted, setSubmitted] = useState(false);

  const branchObj = INITIAL_BRANCHES.find((b) => b.id === selectedBranch);
  const serviceObj = INITIAL_SERVICES.find((s) => s.id === selectedService);
  const vetObj = INITIAL_VETERINARIANS.find((v) => v.id === selectedVet);

  const handleFinish = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName || !customerPhone || !petName) {
      alert('Por favor completa todos los campos requeridos del cliente y la mascota.');
      return;
    }

    storageService.addAppointment({
      date,
      time,
      customerName,
      customerPhone,
      customerEmail: customerEmail || 'sin-correo@demo.com',
      petName,
      petSpecies,
      serviceId: selectedService,
      serviceName: serviceObj?.name || '',
      branchId: selectedBranch,
      branchName: branchObj?.name || '',
      vetId: selectedVet,
      vetName: vetObj?.name || '',
      status: 'Pendiente',
      notes: 'Solicitud generada desde la web pública (Demostración)',
    });

    setSubmitted(true);
  };

  if (submitted) {
    const summaryText = encodeURIComponent(
      `Hola POKER-VET Animal World II, solicito confirmación para una cita veterinaria:\n` +
      `- Cliente: ${customerName}\n` +
      `- Mascota: ${petName} (${petSpecies})\n` +
      `- Servicio: ${serviceObj?.name}\n` +
      `- Sede: ${branchObj?.name}\n` +
      `- Fecha: ${date} a las ${time}`
    );

    return (
      <div className="max-w-2xl mx-auto my-12 p-8 bg-white rounded-3xl border border-vet-border text-center space-y-6 shadow-sm">
        <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-10 h-10" />
        </div>
        <h2 className="text-2xl font-bold text-vet-text">Solicitud de Cita Registrada Localmente</h2>
        <p className="text-sm text-vet-muted leading-relaxed">
          Tu solicitud ha sido guardada en la memoria local de la demostración y aparecerá inmediatamente en el <strong>Panel Administrativo</strong>.
        </p>

        <div className="bg-vet-bg p-4 rounded-xl border border-vet-border text-left text-xs space-y-1.5 text-vet-text">
          <p><strong>Sede:</strong> {branchObj?.name}</p>
          <p><strong>Servicio:</strong> {serviceObj?.name}</p>
          <p><strong>Veterinario:</strong> {vetObj?.name}</p>
          <p><strong>Fecha y Hora:</strong> {date} @ {time}</p>
          <p><strong>Mascota:</strong> {petName} ({petSpecies})</p>
        </div>

        <a
          href={`https://wa.me/573000000000?text=${summaryText}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center w-full py-3.5 px-6 bg-emerald-600 text-white font-bold rounded-xl hover:bg-emerald-700 transition-all"
        >
          Solicitar confirmación por WhatsApp
        </a>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-10 space-y-8">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold text-vet-text">Agendar Cita Veterinaria</h1>
        <p className="text-sm text-vet-muted">Paso {step} de 6 — Proceso guiado para la atención de tu mascota.</p>
      </div>

      {/* Wizard Steps Navigation */}
      <div className="flex justify-between items-center bg-white p-4 rounded-2xl border border-vet-border text-xs font-semibold overflow-x-auto">
        {[1, 2, 3, 4, 5, 6].map((s) => (
          <div
            key={s}
            onClick={() => s < step && setStep(s)}
            className={`flex items-center space-x-2 px-3 py-1.5 rounded-lg cursor-pointer ${
              s === step ? 'bg-vet-primary text-white' : s < step ? 'bg-vet-light text-vet-primary' : 'text-vet-muted'
            }`}
          >
            <span>Step {s}</span>
          </div>
        ))}
      </div>

      <div className="bg-white p-6 md:p-8 rounded-3xl border border-vet-border shadow-sm">
        {step === 1 && (
          <div className="space-y-6">
            <h2 className="text-lg font-bold text-vet-text flex items-center">
              <MapPin className="w-5 h-5 mr-2 text-vet-primary" /> Paso 1: Selecciona la Sede
            </h2>
            <div className="grid md:grid-cols-3 gap-4">
              {INITIAL_BRANCHES.map((b) => (
                <div
                  key={b.id}
                  onClick={() => setSelectedBranch(b.id)}
                  className={`p-4 rounded-2xl border cursor-pointer transition-all ${
                    selectedBranch === b.id ? 'border-vet-primary bg-vet-light' : 'border-vet-border hover:border-vet-primary/50'
                  }`}
                >
                  <h3 className="font-bold text-sm text-vet-text">{b.name}</h3>
                  <p className="text-xs text-vet-muted mt-1">{b.address}</p>
                </div>
              ))}
            </div>
            <button onClick={() => setStep(2)} className="w-full py-3 bg-vet-primary text-white font-semibold rounded-xl">
              Siguiente: Seleccionar Servicio
            </button>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6">
            <h2 className="text-lg font-bold text-vet-text flex items-center">
              <Stethoscope className="w-5 h-5 mr-2 text-vet-primary" /> Paso 2: Selecciona el Servicio
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              {INITIAL_SERVICES
  .filter((s) => !['petshop', 'medicamentos'].includes(s.id))
  .map((s) => (
                <div
                  key={s.id}
                  onClick={() => setSelectedService(s.id)}
                  className={`p-4 rounded-2xl border cursor-pointer transition-all ${
                    selectedService === s.id ? 'border-vet-primary bg-vet-light' : 'border-vet-border'
                  }`}
                >
                  <h3 className="font-bold text-sm text-vet-text">{s.name}</h3>
                  <p className="text-xs text-vet-muted mt-1">{s.description}</p>
                </div>
              ))}
            </div>
            <div className="flex gap-4">
              <button onClick={() => setStep(1)} className="w-1/3 py-3 border border-vet-border rounded-xl font-semibold">Atrás</button>
              <button onClick={() => setStep(3)} className="w-2/3 py-3 bg-vet-primary text-white font-semibold rounded-xl">Siguiente</button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-6">
            <h2 className="text-lg font-bold text-vet-text flex items-center">
              <User className="w-5 h-5 mr-2 text-vet-primary" /> Paso 3: Selecciona el Veterinario
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              {INITIAL_VETERINARIANS.map((v) => (
                <div
                  key={v.id}
                  onClick={() => setSelectedVet(v.id)}
                  className={`p-4 rounded-2xl border cursor-pointer flex items-center space-x-3 ${
                    selectedVet === v.id ? 'border-vet-primary bg-vet-light' : 'border-vet-border'
                  }`}
                >
                  <img src={v.avatar} alt={v.name} className="w-12 h-12 rounded-full object-cover" />
                  <div>
                    <h3 className="font-bold text-sm text-vet-text">{v.name}</h3>
                    <p className="text-xs text-vet-muted">{v.specialtyName}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="flex gap-4">
              <button onClick={() => setStep(2)} className="w-1/3 py-3 border border-vet-border rounded-xl font-semibold">Atrás</button>
              <button onClick={() => setStep(4)} className="w-2/3 py-3 bg-vet-primary text-white font-semibold rounded-xl">Siguiente</button>
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="space-y-6">
            <h2 className="text-lg font-bold text-vet-text flex items-center">
              <CalendarIcon className="w-5 h-5 mr-2 text-vet-primary" /> Paso 4: Selecciona Fecha y Hora
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-semibold text-vet-text">Fecha:</label>
                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full mt-1 p-3 border border-vet-border rounded-xl text-sm"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-vet-text">Hora de atención:</label>
                <select
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  className="w-full mt-1 p-3 border border-vet-border rounded-xl text-sm"
                >
                  <option value="08:00">08:00 AM</option>
                  <option value="09:30">09:30 AM</option>
                  <option value="11:00">11:00 AM</option>
                  <option value="14:00">02:00 PM</option>
                  <option value="15:30">03:30 PM</option>
                </select>
              </div>
            </div>
            <div className="flex gap-4">
              <button onClick={() => setStep(3)} className="w-1/3 py-3 border border-vet-border rounded-xl font-semibold">Atrás</button>
              <button onClick={() => setStep(5)} className="w-2/3 py-3 bg-vet-primary text-white font-semibold rounded-xl">Siguiente</button>
            </div>
          </div>
        )}

        {step === 5 && (
          <form onSubmit={(e) => { e.preventDefault(); setStep(6); }} className="space-y-4">
            <h2 className="text-lg font-bold text-vet-text">Paso 5: Datos del Cliente y Mascota</h2>
            <div className="grid md:grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="Nombre completo del Propietario *"
                required
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                className="p-3 border border-vet-border rounded-xl text-sm"
              />
              <input
                type="tel"
                placeholder="Teléfono de contacto *"
                required
                value={customerPhone}
                onChange={(e) => setCustomerPhone(e.target.value)}
                className="p-3 border border-vet-border rounded-xl text-sm"
              />
              <input
                type="text"
                placeholder="Nombre de la Mascota *"
                required
                value={petName}
                onChange={(e) => setPetName(e.target.value)}
                className="p-3 border border-vet-border rounded-xl text-sm"
              />
              <select
                value={petSpecies}
                onChange={(e) => setPetSpecies(e.target.value as any)}
                className="p-3 border border-vet-border rounded-xl text-sm"
              >
                <option value="Perro">Perro</option>
                <option value="Gato">Gato</option>
                <option value="Aves">Ave</option>
              </select>
            </div>
            <div className="flex gap-4 pt-4">
              <button type="button" onClick={() => setStep(4)} className="w-1/3 py-3 border border-vet-border rounded-xl font-semibold">Atrás</button>
              <button type="submit" className="w-2/3 py-3 bg-vet-primary text-white font-semibold rounded-xl">Revisar Resumen</button>
            </div>
          </form>
        )}

        {step === 6 && (
          <div className="space-y-6">
            <h2 className="text-lg font-bold text-vet-text">Paso 6: Confirmación Final</h2>
            <div className="bg-vet-bg p-5 rounded-2xl border border-vet-border space-y-2 text-sm text-vet-text">
              <p><strong>Sede:</strong> {branchObj?.name}</p>
              <p><strong>Servicio:</strong> {serviceObj?.name}</p>
              <p><strong>Veterinario:</strong> {vetObj?.name}</p>
              <p><strong>Fecha / Hora:</strong> {date} @ {time}</p>
              <p><strong>Propietario:</strong> {customerName} ({customerPhone})</p>
              <p><strong>Mascota:</strong> {petName} ({petSpecies})</p>
            </div>
            <div className="flex gap-4">
              <button onClick={() => setStep(5)} className="w-1/3 py-3 border border-vet-border rounded-xl font-semibold">Atrás</button>
              <button onClick={handleFinish} className="w-2/3 py-3 bg-vet-primary text-white font-bold rounded-xl shadow-lg">Confirmar Agendamiento</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}