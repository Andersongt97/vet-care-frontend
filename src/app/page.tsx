'use client';

import Link from 'next/link';
import { 
  Calendar, ShieldCheck, HeartPulse, MapPin, Phone, 
  ArrowRight, Star, Clock, CheckCircle2, Award, Activity 
} from 'lucide-react';
import { INITIAL_SERVICES } from '@/data/services';
import { INITIAL_BRANCHES } from '@/data/branches';
import { formatPrice } from '@/lib/utils';

export default function HomePage() {
  return (
    <div className="space-y-20 pb-20">
      {/* Hero Section Principal */}
      <section className="relative bg-gradient-to-b from-vet-light/60 via-vet-bg to-vet-bg border-b border-vet-border overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 grid lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full text-xs font-bold bg-white text-vet-primary border border-vet-primary/20 shadow-sm">
              <ShieldCheck className="w-4 h-4 text-vet-primary" />
              <span>Red Hospitalaria Certificada en Alta Médica</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-vet-text leading-tight tracking-tight">
              Medicina veterinaria avanzada con el <span className="text-vet-primary underline decoration-vet-light decoration-4 underline-offset-4">amor que merecen</span>.
            </h1>

            <p className="text-base sm:text-lg text-vet-muted max-w-2xl leading-relaxed">
              Diagnóstico de alta precisión, urgencias 24/7 y especialistas en dermatología, cardiología y ortopedia para acompañar a tu mascota en cada etapa de su vida.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link
                href="/agendar-cita"
                className="inline-flex items-center justify-center px-8 py-4 rounded-xl bg-vet-primary text-white font-bold text-sm shadow-xl hover:bg-vet-dark hover:scale-[1.01] transition-all"
              >
                <Calendar className="w-5 h-5 mr-2" /> Agendar Cita Médica
              </Link>
              <Link
                href="/servicios"
                className="inline-flex items-center justify-center px-8 py-4 rounded-xl bg-white border border-vet-border text-vet-text font-bold text-sm shadow-sm hover:bg-vet-light transition-all"
              >
                Conocer Servicios Clínicos
              </Link>
            </div>

            {/* Garantías y Certificaciones */}
            <div className="pt-6 grid grid-cols-3 gap-4 border-t border-vet-border/80 text-xs font-semibold text-vet-text">
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-vet-primary shrink-0" />
                <span>Urgencias 24 Horas</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-vet-primary shrink-0" />
                <span>Laboratorio propio</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-vet-primary shrink-0" />
                <span>Espacios Cat-Friendly</span>
              </div>
            </div>
          </div>

          {/* Imagen de Portada y Tarjetas Flotantes */}
          <div className="lg:col-span-5 relative">
            <div className="relative aspect-4/5 rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
              <img
                src="https://images.unsplash.com/photo-1628009368231-7bb7cfcb0def?auto=format&fit=crop&q=80&w=1000"
                alt="Consulta Veterinaria Profesional"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>
            </div>

            {/* Badge de Satisfacción Flotante */}
            <div className="absolute -bottom-6 -left-6 bg-white p-5 rounded-2xl shadow-xl border border-vet-border flex items-center space-x-4 max-w-xs">
              <div className="p-3 bg-vet-light rounded-xl text-vet-primary">
                <Star className="w-6 h-6 fill-current text-amber-500" />
              </div>
              <div>
                <p className="font-extrabold text-vet-text text-sm">+15,000 Pacientes</p>
                <p className="text-xs text-vet-muted">Valoración promedio 4.9/5 por propietarios</p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Por qué elegir VetCare (Pilares Médicos) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-xs font-bold uppercase tracking-wider text-vet-primary bg-vet-light px-3 py-1 rounded-full">
            Excelencia Hospitalaria
          </span>
          <h2 className="text-3xl font-extrabold text-vet-text">
            Estándares internacionales al servicio de la salud animal
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-3xl border border-vet-border shadow-sm hover:shadow-md transition-all space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-vet-light text-vet-primary flex items-center justify-center font-bold">
              <Activity className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-vet-text">Tecnología de Diagnóstico</h3>
            <p className="text-sm text-vet-muted leading-relaxed">
              Equipos de ecocardiografía doppler, ecografía abdominal y radiografía digital directa para diagnósticos certeros en minutos.
            </p>
          </div>

          <div className="bg-white p-8 rounded-3xl border border-vet-border shadow-sm hover:shadow-md transition-all space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-vet-light text-vet-primary flex items-center justify-center font-bold">
              <HeartPulse className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-vet-text">Quirófanos Avanzados</h3>
            <p className="text-sm text-vet-muted leading-relaxed">
              Monitoreo multiparámetro continuo, anestesia inhalatoria y salas de cirugía esterilizadas con flujo de aire controlado.
            </p>
          </div>

          <div className="bg-white p-8 rounded-3xl border border-vet-border shadow-sm hover:shadow-md transition-all space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-vet-light text-vet-primary flex items-center justify-center font-bold">
              <Award className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-vet-text">Especialistas Titulados</h3>
            <p className="text-sm text-vet-muted leading-relaxed">
              Médicos veterinarios con posgrado en dermatología, ortopedia, cardiología y medicina felina dedicada.
            </p>
          </div>
        </div>
      </section>

      {/* Servicios Destacados */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h2 className="text-3xl font-extrabold text-vet-text">Servicios Médicos Especializados</h2>
            <p className="text-sm text-vet-muted mt-1">Planes preventivos y tratamientos adaptados a cada especie.</p>
          </div>
          <Link href="/servicios" className="inline-flex items-center text-sm font-bold text-vet-primary hover:underline">
            Ver catálogo completo de servicios <ArrowRight className="w-4 h-4 ml-1" />
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {INITIAL_SERVICES.slice(0, 3).map((service) => (
            <div key={service.id} className="bg-white rounded-3xl border border-vet-border overflow-hidden shadow-sm hover:shadow-xl transition-all flex flex-col justify-between">
              <div>
                <div className="relative h-52 overflow-hidden">
                  <img src={service.image} alt={service.name} className="w-full h-full object-cover transition-transform duration-500 hover:scale-105" />
                  <span className="absolute top-4 left-4 bg-white/95 backdrop-blur-sm text-vet-primary text-xs font-bold px-3 py-1 rounded-full shadow-sm">
                    {service.category}
                  </span>
                </div>
                <div className="p-6 space-y-3">
                  <h3 className="text-xl font-bold text-vet-text">{service.name}</h3>
                  <p className="text-xs text-vet-muted leading-relaxed line-clamp-3">{service.description}</p>
                </div>
              </div>

              <div className="p-6 pt-0 border-t border-vet-border/50 flex items-center justify-between mt-4">
                <div>
                  <span className="text-[10px] uppercase font-bold text-vet-muted block">Precio Estimado</span>
                  <span className="text-base font-extrabold text-vet-text">{formatPrice(service.priceEstimate)}</span>
                </div>
                <Link
                  href={`/agendar-cita?servicio=${service.id}`}
                  className="px-4 py-2.5 rounded-xl bg-vet-primary text-white text-xs font-bold hover:bg-vet-dark transition-all"
                >
                  Agendar Cita
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Sedes y Cobertura */}
      <section className="bg-white py-16 border-y border-vet-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h2 className="text-3xl font-extrabold text-vet-text">Nuestra Red de Sedes</h2>
            <p className="text-sm text-vet-muted">Instalaciones diseñadas para la comodidad y tranquilidad de tu mascota.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {INITIAL_BRANCHES.map((branch) => (
              <div key={branch.id} className="bg-vet-bg rounded-3xl border border-vet-border overflow-hidden p-6 space-y-5 shadow-sm hover:shadow-md transition-all">
                <div className="h-44 rounded-2xl overflow-hidden">
                  <img src={branch.image} alt={branch.name} className="w-full h-full object-cover" />
                </div>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="font-bold text-lg text-vet-text">{branch.name}</h3>
                    {branch.isMain && (
                      <span className="text-[10px] font-bold bg-vet-light text-vet-primary px-2 py-0.5 rounded-full">Sede Principal</span>
                    )}
                  </div>
                  <p className="text-xs text-vet-muted flex items-start">
                    <MapPin className="w-4 h-4 mr-1.5 text-vet-primary shrink-0 mt-0.5" />
                    {branch.address}
                  </p>
                  <p className="text-xs text-vet-muted flex items-center">
                    <Phone className="w-4 h-4 mr-1.5 text-vet-primary shrink-0" />
                    {branch.phone}
                  </p>
                  <p className="text-xs font-medium text-vet-dark bg-vet-light p-3 rounded-xl">
                    <Clock className="w-3.5 h-3.5 inline mr-1.5" />
                    {branch.hours}
                  </p>
                </div>
                <Link
                  href={`/agendar-cita?sede=${branch.id}`}
                  className="block text-center w-full py-3 rounded-xl bg-vet-primary text-white text-xs font-bold hover:bg-vet-dark transition-all"
                >
                  Agendar en esta Sede
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}