import { CalendarIcon, ChevronRightIcon, MapPinIcon, PhoneIcon, PlusIcon, VideoIcon } from "lucide-react";
import React from "react";
import { useNavigate } from "react-router-dom";
import { CalendarSuccessModal } from "./CalendarSuccessModal";
import { Avatar, AvatarFallback } from "./ui/avatar";
import { Button } from "./ui/button";

interface AppointmentSuccessModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AppointmentSuccessModal: React.FC<AppointmentSuccessModalProps> = ({
  isOpen,
  onClose,
}) => {
  const navigate = useNavigate();
  const [showCalendarSuccess, setShowCalendarSuccess] = React.useState(false);

  if (!isOpen) return null;

  const handleBackToHome = () => {
    navigate("/");
    onClose();
  };

  const handleAddToCalendar = () => {
    setShowCalendarSuccess(true);
  };

  const handleCalendarSuccessClose = () => {
    setShowCalendarSuccess(false);
    onClose();
  };

  return (
    <>
      <div className="fixed inset-0 z-[40] flex items-center justify-center">
        {/* Backdrop */}
        <div
          className="absolute inset-0 bg-black/20 backdrop-blur-sm"
          onClick={onClose}
        />

        {/* Modal */}
        <div className="relative bg-white rounded-2xl shadow-lg w-full max-w-[550px] mx-4 p-8">
          {/* Header */}
          <div className="text-center mb-6">
            <h2 className="text-3xl font-normal text-primary-900 mb-3">
              ¡Tu cita ha sido reservada con éxito!
            </h2>
            <p className="text-base text-gray-800 font-semibold">
              Recibirás un email de confirmación y recordatorios antes de la cita.
            </p>
          </div>

{/* CENTRO: profesional + lista, centrados por ancho real */}
<div className="mb-10 w-full flex justify-center">
  {/* Columna: ocupa solo el ancho del contenido */}
  <div className="w-fit flex flex-col items-center">
    {/* Fila Profesional: centrada */}
    <div className="flex items-center gap-3 mb-6 justify-center">
      <Avatar className="w-12 h-12">
        <img
          src="/profesional.jpg"
          alt="Profesional"
          className="w-full h-full object-cover rounded-full"
        />
        <AvatarFallback>P</AvatarFallback>
      </Avatar>
      <span className="text-primary-900 font-semibold text-base">
        Profesional
      </span>
    </div>

    {/* Lista: ocupa el ancho del bloque y alinea a la izquierda */}
    <div className="space-y-4 text-left w-full">
      <div className="flex items-center gap-3">
        <PlusIcon className="w-5 h-5 text-primary-900/70" />
        <span className="text-primary-900 text-base">Tratamiento</span>
      </div>

      <div className="flex items-center gap-3">
        <VideoIcon className="w-5 h-5 text-primary-900/70" />
        <span className="text-primary-900 text-base">Modalidad</span>
      </div>

      <div className="flex items-center gap-3">
        <CalendarIcon className="w-5 h-5 text-primary-900/70" />
        <span className="text-primary-900 text-base">Fecha y hora</span>
      </div>
      <div className="flex items-center gap-3">
        <MapPinIcon className="w-5 h-5 text-primary-900/70" />
        <span className="text-primary-900 text-base">Dirección</span>
      </div>

      <div className="flex items-center gap-3">
        <PhoneIcon className="w-5 h-5 text-primary-900/70" />
        <span className="text-primary-900 text-base">Teléfono</span>
      </div>
    </div>
  </div>
</div>


          {/* Botones */}
          <div className="flex items-center justify-center gap-6">
            <Button
              type="button"
              className="w-[212px] justify-center rounded-full px-6 py-3 bg-primary-100 text-primary-900 hover:bg-primary-200 border-0 shadow-none"
              onClick={handleBackToHome}
            >
              <span className="text-[15px] font-medium">
                Volver a la página de inicio
              </span>
            </Button>

            <Button
              type="button"
              className="w-[237px] justify-center rounded-full px-6 py-3 bg-white text-primary-900 hover:bg-primary-50 border border-gray-200 shadow"
              onClick={handleAddToCalendar}
            >
              <span className="text-[15px] font-medium">
                Añadir cita a tu calendario
              </span>
              <ChevronRightIcon className="ml-2 w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>

      <CalendarSuccessModal
        isOpen={showCalendarSuccess}
        onClose={handleCalendarSuccessClose}
      />
    </>
  );
};
