import { CheckCircleIcon } from "lucide-react";
import React from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "./ui/button";

interface CalendarSuccessModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CalendarSuccessModal: React.FC<CalendarSuccessModalProps> = ({
  isOpen,
  onClose,
}) => {
  const navigate = useNavigate();

  if (!isOpen) return null;

  const handleBackToHome = () => {
    navigate("/");
    onClose();
  };

  const handleGoToReservations = () => {
    navigate("/patient-dashboard");
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[45] flex items-center justify-center">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/20 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative bg-white rounded-[8px] shadow-lg w-full max-w-[535px] mx-4 p-8">
        {/* Header verde a TODO el ancho (usamos márgenes negativos para cubrir el padding) */}
        <div className="-mx-8 -mt-8 px-8 py-4 bg-[#F1F5EA] rounded-[8px] flex items-center gap-3">
          <CheckCircleIcon className="w-6 h-6 text-[#567D2C]" />
          <span className="text-[#567D2C] font-semibold text-lg">Éxito</span>
        </div>

        {/* Mensaje */}
        <div className="mt-6 mb-4">
          <p className="text-[22px] leading-7 text-gray-600">
            Tu cita ha sido añadida a tu calendario con éxito
          </p>
        </div>

        {/* Divisor fino */}
        <div className="-mx-8 mb-6">
          <hr className="border-t border-gray-200" />
        </div>

        {/* Botones alineados a la izquierda, estilo píldora */}
        <div className="flex gap-4 justify-start">
          <Button
            type="button"
            className="w-[264px] justify-center rounded-full px-6 py-3 bg-white text-primary-900 font-semibold shadow-md hover:shadow-lg hover:bg-gray-50 border-0"
            onClick={handleBackToHome}
          >
            Volver a la página de inicio
          </Button>

          <Button
            type="button"
            className="w-[220px] justify-center rounded-full px-6 py-3 bg-primary-800 text-white font-semibold hover:bg-primary-800"
            onClick={handleGoToReservations}
          >
            Ir a mis reservas
          </Button>
        </div>
      </div>
    </div>
  );
};
