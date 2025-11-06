import {
  ChevronLeftIcon,
  ChevronRightIcon,
  ChevronDownIcon, // Icono para el selector de mes/año
  MapPinIcon,
  PhoneIcon,
  InfoIcon, // Icono para banners
  AlertCircleIcon, // Icono alternativo para banner de advertencia si prefieres
  X as XIcon, // Icono para cerrar banners
  InstagramIcon,
  FacebookIcon,
  LinkedinIcon,
} from "lucide-react";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { CancellationPolicyModal } from "../../../../components/CancellationPolicyModal";
import { Button } from "../../../../components/ui/button";
import { Card, CardContent } from "../../../../components/ui/card";

// Definir tipo para los slots de tiempo
type TimeSlot = {
  time: string;
  status: 'selected' | 'available' | 'unavailable' | 'inactive';
};

// --- DATOS DE HORARIOS POR DÍA (AJUSTADOS A LA IMAGEN f119fb) ---


// Plantilla para días con todos los slots disponibles (empezando a las 09:00 AM)
// (Usaremos una estructura similar a Lunes pero empezando a las 09:00, como en la imagen)
const defaultAvailableSlots: TimeSlot[] = [
  { time: "09:00 AM", status: "available" },
  { time: "10:00 AM", status: "available" },
  { time: "11:00 AM", status: "available" },
  { time: "12:00 PM", status: "available" },
  { time: "01:00 PM", status: "available" },
  { time: "02:00 PM", status: "available" },
  { time: "03:00 PM", status: "available" },
  { time: "04:00 PM", status: "available" },
];

// Lunes (Índice 0): 3ra hora no disponible
const lunesSlots: TimeSlot[] = defaultAvailableSlots.map((slot, index) => 
  index === 2 ? { ...slot, status: 'unavailable' } : slot
);

// Martes (Índice 1): 3ra hora no disponible
const martesSlots: TimeSlot[] = defaultAvailableSlots.map((slot, index) => 
  index === 2 ? { ...slot, status: 'unavailable' } : slot
);

// Miércoles (Índice 2): 4ta hora no disponible
const miercolesSlots: TimeSlot[] = defaultAvailableSlots.map((slot, index) => 
  index === 3 ? { ...slot, status: 'unavailable' } : slot
);

// Viernes (Índice 4): Todo disponible
const viernesSlots: TimeSlot[] = defaultAvailableSlots;

const timeSlotsData: { [key: string]: TimeSlot[] } = {
  // Lunes 18 (Índice 0)
  "0": lunesSlots,
  // Martes 19 (Índice 1)
  "1": martesSlots,
  // Miércoles 20 (Índice 2)
  "2": miercolesSlots,
  // Jueves 21 (Índice 3) - Vacío según la imagen
  "3": [],
  // Viernes 22 (Índice 4)
  "4": viernesSlots,
};
// --- FIN DATOS DE HORARIOS POR DÍA ---

export const MainContentSection = (): JSX.Element => {
  // Estado para manejar los slots del día activo (Martes 19 inicialmente)
  const [selectedTimeSlotId, setSelectedTimeSlotId] = React.useState<string | null>(null); // ID: dayIndex-time

  const [currentMonth] = React.useState("Agosto");
  const [currentYear] = React.useState("2025");
  const [isCancellationPolicyOpen, setIsCancellationPolicyOpen] = React.useState(false);
  // --- ESTADOS PARA LOS NUEVOS BANNERS ---
  const [isInfoBannerDismissed, setIsInfoBannerDismissed] = React.useState(false);
  const [isWarningBannerDismissed, setIsWarningBannerDismissed] = React.useState(false);
  // --- FIN ESTADOS PARA LOS NUEVOS BANNERS ---
  const navigate = useNavigate();

  const breadcrumbSteps = [
    { label: "Selección tratamiento", active: false },
    { label: "Selección horario", active: true },
    { label: "Inicia sesión", active: false },
    { label: "Confirmación y pago", active: false },
  ];

  // --- ACTUALIZADO daysOfWeek para reflejar el día activo ---
  const daysOfWeek = [
    { name: "Lunes", date: "18"},
    { name: "Martes", date: "19"},
    { name: "Miércoles", date: "20"},
    { name: "Jueves", date: "21"},
    { name: "Viernes", date: "22"},
  ];
  // --- FIN ACTUALIZACIÓN daysOfWeek ---


// --- LÓGICA DE SELECCIÓN DE HORA (Adaptada para día activo) ---
  const handleTimeSelect = (dayIndex: number, time: string, status: TimeSlot['status']) => {
      // No permitir seleccionar si está no disponible
      if (status === 'unavailable' || status === 'inactive') {
          return;
      }

      const clickedSlotId = `${dayIndex}-${time}`;

      // Si se hace clic en el slot ya seleccionado, se deselecciona
      if (selectedTimeSlotId === clickedSlotId) {
          setSelectedTimeSlotId(null);
      } else {
          // Si se hace clic en un slot disponible, se selecciona
          setSelectedTimeSlotId(clickedSlotId);
      }
  };
  // --- FIN LÓGICA DE SELECCIÓN DE HORA ---



const handleScheduleAppointment = () => {
  console.log("Horario seleccionado:", selectedTimeSlotId);
  // Modifica la navegación para pasar el estado
  navigate("/login-registration", { state: { breadcrumbSteps } });
};
    const socialLinks = [
      { name: "Instagram", icon: <InstagramIcon className="w-5 h-5 text-primary-900" /> },
      { name: "Facebook", icon: <FacebookIcon className="w-5 h-5 text-primary-900" /> },
      { name: "Lindkedin", icon: <LinkedinIcon className="w-5 h-5 text-primary-900" /> },
    ];

  // --- VARIABLES PARA CONTROLAR VISIBILIDAD DE BANNERS ---
  const showInfoBanner = !isInfoBannerDismissed;
  const showWarningBanner = !isWarningBannerDismissed;
  // --- FIN VARIABLES PARA CONTROLAR VISIBILIDAD DE BANNERS ---

  // --- VARIABLE PARA HABILITAR BOTÓN AGENDAR (REVISADA) ---
  // Habilitado si hay un ID seleccionado Y el slot correspondiente tiene status 'selected'
  const isTimeSlotSelectedAndAvailable = selectedTimeSlotId !== null;
 // --- FIN VARIABLE PARA HABILITAR BOTÓN AGENDAR ---

  return (
    <section className="flex flex-col items-start gap-6 pt-24 pb-16 px-16 relative w-full">
      {/* Breadcrumb navigation */}
      <div className="flex items-center gap-4 py-1 w-full">
        {breadcrumbSteps.map((step, index) => (
          <div
            key={`step-${index}`}
            className={`inline-flex items-center gap-1 ${
              step.active ? "" : "opacity-25"
            }`}
          >
            <span
              className={`text-xs ${
                step.active ? "font-semibold" : "font-medium"
              } text-shadow-800 leading-[18px] [font-family:'Inter',Helvetica]`}
            >
              {step.label}
            </span>
            {index < breadcrumbSteps.length - 1 && (
              <ChevronRightIcon className="w-4 h-4 text-shadow-800" />
            )}
          </div>
        ))}
      </div>

       {/* Professional card */}
       {/* --- CORRECCIÓN CARD PROFESIONAL (v3 - Layout 3 columnas) --- */}
       <Card className="w-full border border-solid border-[#dcdce2] shadow-[0px_0px_8px_rgba(0,0,0,0.1)] rounded-lg bg-white overflow-hidden">
        <CardContent className="flex p-0 h-[144px]"> {/* Altura de Figma */}
          <div className="w-[166px] h-full flex-shrink-0">
            <img
              className="h-full w-full object-cover rounded-l-lg"
              alt="Professional"
              src="/9ed8871431e38c555a92361057be591190379d9c.jpg"
            />
          </div>
          {/* Contenedor principal del contenido, padding y gap según Figma */}
          <div className="flex flex-1 justify-between items-start py-3 pr-3 pl-6 gap-6"> {/* py-3=12px, pr-3=12px, pl-6=24px, gap-6=24px */}

            {/* Columna Izquierda: Info básica profesional */}
            <div className="flex flex-col justify-start gap-2 pt-1 flex-shrink-0 w-[700px]"> {/* Ajustado width y flex-shrink */}
                <h6 className="font-heading-h6 font-[number:var(--heading-h6-font-weight)] text-primary-900 text-[length:var(--heading-h6-font-size)] tracking-[var(--heading-h6-letter-spacing)] leading-[var(--heading-h6-line-height)] [font-style:var(--heading-h6-font-style)]">
                  Profesional
                </h6>
                {/* Aquí puedes añadir 'Especialidad' si es necesario */}
            </div>

            {/* Columna Central: Detalles del Servicio */}
            <div className="flex flex-col justify-start gap-2 pt-1 flex-grow ml-120px"> {/* flex-grow para ocupar espacio */}
                <div className="flex flex-col gap-2"> {/* gap-2 = 8px entre textos */}
                  <p className="font-semibold text-sm leading-tight text-black"> {/* P2 Semibold */}
                    Sesión de "(nombre del servicio)"
                  </p>
                  <p className="text-xs font-normal leading-tight text-black"> {/* P1 Normal */}
                    Duración
                  </p>
                  <p className="text-xs font-normal leading-tight text-black"> {/* P1 Normal */}
                    Modalidad
                  </p>
                </div>
                <p className="text-xs font-semibold leading-tight text-black pt-4"> {/* P1 Semibold, pt-4=16px */}
                  $0 CLP
                </p>
            </div>

            {/* Columna Derecha: Contacto */}
            <div className="flex flex-col gap-1 w-[162px] flex-shrink-0 pt-1"> {/* Ancho fijo */}
                <div className="flex items-start gap-2.5">
                  <MapPinIcon className="w-6 h-6 text-black flex-shrink-0 mt-0.5"/>
                  <span className="font-normal text-black text-xs leading-relaxed underline">
                    Antonio varas 320, Providencia
                  </span>
                </div>
                <div className="flex items-center gap-2.5">
                  <PhoneIcon className="w-6 h-6 text-black flex-shrink-0"/>
                  <span className="font-normal text-black text-xs leading-relaxed">
                    Teléfono
                  </span>
                </div>
            </div>
          </div>
        </CardContent>
      </Card>
      {/* --- FIN CORRECCIÓN CARD PROFESIONAL --- */}


{/* --- REEMPLAZO BANNERS --- */}
       {/* Banner Informativo 1 */}
       {showInfoBanner && (
        <div className="flex w-full h-[41px] rounded-lg shadow-[0px_0px_8px_rgba(0,0,0,0.1)] overflow-hidden">
          <div className="flex items-center justify-center w-10 h-full bg-[#738C7C] rounded-l-md flex-shrink-0">
            <InfoIcon className="w-6 h-6 text-white" />
          </div>
          {/* --- CORRECCIÓN AQUÍ --- */}
          <div className="flex-1 flex items-center justify-between px-4 bg-white rounded-r-md min-w-0 gap-4"> {/* Mantenemos justify-between y gap */}
            <p className="text-sm font-semibold text-primary-900 [font-family:'Inter',Helvetica] truncate"> {/* Quitamos flex-grow */}
              Las citas agendadas con menos de “X” horas de antelación, no son reembolsables.
            </p>
            {/* Contenedor para botones a la derecha */}
            <div className="flex items-center flex-shrink-0 gap-2 ml-auto"> {/* Añadido ml-auto */}
                {/* Botón para abrir modal */}
                <Button
                  variant="link"
                  className="text-sm font-semibold text-primary-800 underline h-auto p-0 hover:text-primary-700 flex-shrink-0" // Quitado ml-4
                  onClick={() => setIsCancellationPolicyOpen(true)}
                >
                  Revisar política de cancelación
                </Button>
                {/* Botón para cerrar banner */}
                <button
                  onClick={() => setIsInfoBannerDismissed(true)}
                  className="p-1 rounded-full hover:bg-gray-100 flex-shrink-0" // Quitado ml-2
                >
                  <XIcon className="w-4 h-4 text-[#A1A1AA]" />
                </button>
            </div>
          </div>
          {/* --- FIN CORRECCIÓN --- */}
        </div>
      )}

{/* Banner Informativo 2 (Warning Style) */}
      {showWarningBanner && (
        <div className="flex w-full h-[41px] rounded-lg shadow-[0px_0px_8px_rgba(0,0,0,0.1)] overflow-hidden">
           {/* Icono */}
          <div className="flex items-center justify-center w-10 h-full bg-[#738C7C] rounded-l-md flex-shrink-0">
             <InfoIcon className="w-6 h-6 text-white" />
             {/* <AlertCircleIcon className="w-6 h-6 text-white" /> */}
          </div>
           {/* --- CORRECCIÓN AQUÍ --- */}
          <div className="flex-1 flex items-center justify-between px-4 bg-white rounded-r-md min-w-0 gap-4"> {/* Mantenemos justify-between y gap */}
            <p className="text-sm font-semibold text-primary-900 [font-family:'Inter',Helvetica] truncate"> {/* Quitamos flex-grow */}
              Las citas agendadas con menos de “X” horas de antelación, no son 100% reembolsables.
            </p>
             {/* Contenedor para botones a la derecha */}
            <div className="flex items-center flex-shrink-0 gap-2 ml-auto"> {/* Añadido ml-auto */}
                {/* Botón para abrir modal */}
                <Button
                  variant="link"
                   className="text-sm font-semibold text-primary-800 underline h-auto p-0 hover:text-primary-700 flex-shrink-0" // Quitado ml-4
                  onClick={() => setIsCancellationPolicyOpen(true)}
                >
                  Revisar política de cancelación
                </Button>
                {/* Botón para cerrar banner */}
                <button
                  onClick={() => setIsWarningBannerDismissed(true)}
                  className="p-1 rounded-full hover:bg-gray-100 flex-shrink-0" // Quitado ml-2
                >
                  <XIcon className="w-4 h-4 text-[#A1A1AA]" />
                </button>
            </div>
          </div>
           {/* --- FIN CORRECCIÓN --- */}
        </div>
      )}
      {/* --- FIN REEMPLAZO BANNERS --- */}


      {/* Schedule selection card */}
      <Card className="w-full border border-solid border-[#dcdce2] shadow-[0px_0px_8px_rgba(0,0,0,0.1)] rounded-lg bg-white">
        <CardContent className="p-6 md:p-8 lg:p-16">
          {/* Calendar Header */}
          <div className="flex justify-center items-center mb-8 relative">
            {/* Month/Year Selector - Centrado */}
            <div className="absolute left-1/2 transform -translate-x-1/2">
                <div className="flex items-center gap-4 bg-primary-50 rounded-3xl px-7 py-[9px]">
                   <span className="text-xs font-semibold text-black">
                     {currentMonth} {currentYear}
                   </span>
                   <ChevronDownIcon className="w-4 h-4 text-black" />
                </div>
            </div>
             <div className="hidden items-center gap-4 ml-auto">
               {/* ... */}
             </div>
          </div>

      {/* Week View Container */}
          <div className="flex flex-col gap-3">

            {/* Days Row (SIN Navegación) */}
            <div className="flex items-center gap-2.5">
                 {/* ELIMINADAS LAS FLECHAS (BOTONES) DE NAVEGACIÓN */}

                 {/* Days Header Grid */}
                 <div className="flex-1 grid grid-cols-5 gap-2.5">
                    {daysOfWeek.map((day, index) => (
                      <div key={index} className="flex flex-col items-center flex-1 py-2.5">
                        <span className="text-base font-normal text-black leading-tight">
                          {day.name}
                        </span>
                        <span className="text-base font-normal text-black leading-tight">
                          {day.date}
                        </span>
                      </div>
                    ))}
                 </div>

                 {/* ELIMINADAS LAS FLECHAS (BOTONES) DE NAVEGACIÓN */}
            </div>

             {/* Time Slots Columns */}
             <div className="flex gap-4 px-8">
               {daysOfWeek.map((day, dayIndex) => {
                 // Carga los datos del día
                 const daySlots = timeSlotsData[dayIndex.toString()] || []; 
                 
                 return (
                   <div key={dayIndex} className="flex-1 flex flex-col items-center gap-2 pt-3">
                     
                     {/* Renderizar guiones si el día no tiene slots (Jueves) */}
                     {daySlots.length === 0 && (
                       <>
                         {defaultAvailableSlots.map((_, index) => (
                            <div key={`dash-${index}`} className="w-full h-10 flex items-center justify-center">
                              <span className="text-primary-900 opacity-60 text-sm">
                                –
                              </span>
                            </div>
                         ))}
                       </>
                     )}
                     
                     {/* Renderizar botones si hay slots */}
                     {daySlots.length > 0 && daySlots.map((slot) => {
                       
                       // --- LÓGICA DE ESTILOS SIMPLIFICADA ---
                       // El slot está seleccionado si su ID global coincide
                       const isSelected = selectedTimeSlotId === `${dayIndex}-${slot.time}`;
                       const isUnavailable = slot.status === 'unavailable';
                       // --- FIN LÓGICA DE ESTILOS ---

                       return (
                         <Button
                           key={slot.time}
                           variant="outline"
                           onClick={() => handleTimeSelect(dayIndex, slot.time, slot.status)}
                           // Deshabilitar click solo si el slot está no disponible
                           disabled={isUnavailable || slot.status === 'inactive'}
                           className={`w-full h-10 px-4 py-2 rounded-[4px] text-sm font-semibold justify-center transition-colors duration-150 border-transparent
                             ${
                               isSelected
                                 ? 'bg-primary-800 text-white hover:bg-primary-700' // 1. Seleccionado (Verde Oscuro)
                                 : isUnavailable
                                 ? 'bg-primary-100 text-primary-900 opacity-60 line-through cursor-not-allowed' // 2. No disponible (Tachado)
                                 : 'bg-primary-100 text-primary-900 hover:bg-primary-200' // 3. Disponible (Verde Claro)
                             }
                           `}
                         >
                           {slot.time.split(' ')[0]}
                         </Button>
                       );
                     })}
                   </div>
                 );
               })}
             </div>
           </div>


          {/* Action buttons */}
          <div className="flex justify-between items-center mt-12">
            <Button
              variant="ghost"
              onClick={() => navigate(-1)}
              className="flex items-center gap-1 px-4 py-[6px] bg-primary-100 rounded-3xl text-primary-800 hover:bg-primary-200 h-auto"
            >
              <ChevronLeftIcon className="w-5 h-5" />
              <span className="text-sm font-semibold">
                Volver
              </span>
            </Button>

            <Button
              className="flex items-center gap-1 px-6 py-[6px] bg-primary-900 rounded-3xl text-white hover:bg-primary-800 h-auto disabled:opacity-50"
              onClick={handleScheduleAppointment}
              disabled={!isTimeSlotSelectedAndAvailable}
            >
              <span className="text-sm font-semibold">
                Agendar hora
              </span>
              <ChevronRightIcon className="w-5 h-5" />
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Modal de Política de Cancelación */}
      <CancellationPolicyModal
        isOpen={isCancellationPolicyOpen}
        onClose={() => setIsCancellationPolicyOpen(false)}
      />
    </section>
  );
};

