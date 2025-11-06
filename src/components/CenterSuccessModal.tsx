import { CalendarIcon, ChevronRightIcon, MapPinIcon, PhoneIcon, PlusIcon, VideoIcon } from "lucide-react";
import React from "react";
import { useNavigate } from "react-router-dom";
import { CalendarSuccessModal } from "./CalendarSuccessModal";
import { Button } from "./ui/button";

interface CenterSuccessModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CenterSuccessModal: React.FC<CenterSuccessModalProps> = ({
  isOpen,
  onClose,
}) => {
  const navigate = useNavigate();
  const [showCalendarSuccess, setShowCalendarSuccess] = React.useState(false);

  if (!isOpen) return null;

  const handleBackToHome = () => {
    navigate('/');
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
        <div className="relative bg-white rounded-2xl shadow-lg w-full max-w-[500px] mx-4 p-8">
          {/* Header */}
          <div className="text-center mb-8">
            <h2 className="font-heading-h5 text-primary-900 mb-3">
              ¡Tu cita ha sido reservada con éxito!
            </h2>
            <p className="font-paragraph-p3 text-gray-600">
              Recibirás un email de confirmación y recordatorios antes de la cita.
            </p>
          </div>

          {/* Center section with building icon */}
          <div className="flex items-center justify-center gap-3 mb-8">
                <svg width="58" height="59" viewBox="0 0 58 59" fill="none" xmlns="http://www.w3.org/2000/svg">
<rect width="57.5771" height="58.7734" rx="28.7886" fill="#D3E0D7"/>
<path d="M31.8767 27.721C33.4668 26.0166 33.3866 23.3501 31.6971 21.7436C30.0075 20.1372 27.3411 20.1921 25.7185 21.8653C24.0973 23.54 24.1255 26.208 25.7839 27.8454C27.4422 29.4829 30.1102 29.48 31.7639 27.8364C31.804 27.7993 31.8382 27.7607 31.8753 27.7221L31.8767 27.721ZM27.9483 22.3984H29.6289C29.7373 22.3984 29.8427 22.4415 29.9184 22.5187C29.9956 22.5959 30.0387 22.7013 30.0387 22.8097V23.607H30.836C30.9444 23.607 31.0498 23.65 31.127 23.7272C31.2042 23.8029 31.2472 23.9083 31.2472 24.0167V25.6974C31.2472 25.9245 31.0631 26.1086 30.836 26.1086H30.0387V26.9059C30.0402 27.0157 29.9971 27.1197 29.9199 27.1969C29.8427 27.2741 29.7373 27.3171 29.629 27.3171H27.9483C27.7212 27.3171 27.5386 27.133 27.5386 26.9059V26.1086H26.7413C26.5141 26.1086 26.33 25.9245 26.33 25.6974V24.0167C26.33 23.9084 26.3731 23.8029 26.4503 23.7272C26.5275 23.65 26.6314 23.607 26.7413 23.607H27.5386V22.8097C27.5386 22.5825 27.7212 22.3984 27.9483 22.3984ZM29.2177 23.2195H28.3595V24.0167C28.3595 24.1266 28.3165 24.2305 28.2393 24.3077C28.1621 24.3849 28.0581 24.428 27.9483 24.428H27.1525V25.2876H27.9483C28.1754 25.2876 28.358 25.4717 28.358 25.6973V26.4946H29.2176V25.6973C29.2176 25.4702 29.4017 25.2876 29.6289 25.2876H30.4291V24.428H29.6289C29.4017 24.428 29.2176 24.2439 29.2176 24.0167L29.2177 23.2195ZM33.3331 17.6104V15.0775H24.2456V17.6089L33.3331 17.6104ZM34.1541 14.6663V17.6104H41.4511L37.6622 12.8237H19.9148L16.1259 17.6104H23.4229V14.6663C23.4229 14.5564 23.466 14.4525 23.5432 14.3753C23.6204 14.2981 23.7243 14.255 23.8342 14.255H33.7427C33.8525 14.255 33.9564 14.2981 34.0336 14.3753C34.1108 14.4525 34.1541 14.5564 34.1541 14.6663ZM33.0183 27.5857H44.7576V25.3587H33.7979C33.7192 26.153 33.4519 26.9161 33.0183 27.5857ZM33.8111 24.5377H35.0508V18.433H22.5248V24.5392H23.7645C23.9322 21.8876 26.131 19.8225 28.7871 19.8225C31.4432 19.8225 33.6418 21.8877 33.8098 24.5392L33.8111 24.5377ZM23.7822 25.3587H12.8224V27.5857H24.5587C24.1266 26.9162 23.8594 26.153 23.7822 25.3587ZM25.2223 28.4067L22.5247 28.4082V43.5738H25.3901V33.4172C25.3901 33.19 25.5742 33.0059 25.8013 33.0059H31.7772C31.887 33.0059 31.9925 33.049 32.0697 33.1262C32.1469 33.2034 32.1899 33.3088 32.1899 33.4172V43.5738H35.0553V28.4082H32.3562L32.3488 28.4156C31.4045 29.3599 30.1247 29.8899 28.79 29.8899C27.4553 29.8899 26.1741 29.3599 25.2313 28.4156L25.2223 28.4067ZM38.461 35.7824H40.2886L40.2871 31.0018H38.461L38.461 35.7824ZM40.2886 36.6049H38.461V40.9788H40.2886V36.6049ZM38.0482 30.1809H40.6984C40.8068 30.1809 40.9122 30.224 40.9894 30.3012C41.0666 30.3784 41.1111 30.4838 41.1111 30.5922V41.3915C41.1111 41.6172 40.9285 41.8013 40.7014 41.8028H38.0497C37.8211 41.8028 37.637 41.6187 37.637 41.3915V30.5922C37.637 30.365 37.8211 30.1809 38.0497 30.1809L38.0482 30.1809ZM17.2899 35.7824H19.119V31.0019H17.2914L17.2899 35.7824ZM19.1175 36.6049H17.2914V40.9788H19.119L19.1175 36.6049ZM16.8771 30.181H19.5258C19.7529 30.181 19.937 30.3651 19.937 30.5922V41.3916C19.937 41.6187 19.7529 41.8028 19.5258 41.8028H16.8771C16.65 41.8013 16.4659 41.6172 16.4659 41.3916V30.5922C16.4659 30.3651 16.65 30.181 16.8771 30.181ZM26.2113 43.5739H31.3659V33.827H26.2113V43.5739ZM35.8766 24.5392H41.8878V18.433H35.8766V24.5392ZM21.7041 18.433H15.6928V24.5392H21.7041V18.433ZM21.7041 28.4083H14.6667V43.5739H21.7041V28.4083ZM35.8766 43.5739H42.9109V28.4083H35.8766V43.5739ZM40.9851 15.704L42.593 17.7395H42.5945V17.741L42.6049 17.7514L42.6093 17.7573V17.7633L42.6153 17.7692H42.6167V17.7737L42.6182 17.7751V17.7796L42.6227 17.784V17.79L42.6271 17.7944V17.8019L42.6286 17.8063L42.6316 17.8108V17.8212L42.6331 17.8226V17.8256L42.6361 17.833V17.8419L42.6375 17.8464V17.8538L42.639 17.8583L42.642 17.8657V17.8776L42.6435 17.8791L42.6479 17.9043V17.9325L42.6494 17.9385V17.9667L42.6509 17.9726V18.0231L42.6524 24.5394H45.1125C45.3381 24.5394 45.5207 24.722 45.5222 24.9477V27.9971C45.5222 28.2228 45.3381 28.4069 45.1125 28.4084H43.7317V43.574H45.1689C45.3945 43.574 45.5771 43.7581 45.5771 43.9852V46.3637C45.5771 46.5893 45.3945 46.7734 45.1689 46.7734H12.4112C12.3014 46.7734 12.1975 46.7304 12.1203 46.6532C12.0431 46.5774 12 46.472 12 46.3636V43.9852C12 43.7581 12.1841 43.574 12.4112 43.574H13.8469V28.4084H12.4112C12.1841 28.4084 12 28.2243 12 27.9971V24.9477C12 24.722 12.1841 24.5379 12.4112 24.5394H14.8698V18.0219C14.8698 17.915 14.9114 17.8141 14.9857 17.7384L19.3728 12.1885C19.4485 12.0713 19.5792 12 19.7187 12H37.8611C37.9858 12.0015 38.1031 12.0579 38.1803 12.1559L40.9851 15.704ZM12.8225 45.9524H44.7573V44.3965H12.8225V45.9524Z" fill="#2E3D33" stroke="#D3E0D7" stroke-width="0.1"/>
</svg>

            <span className="font-paragraph-p2-semi-bold font-[number:var(--paragraph-p2-semi-bold-font-weight)] text-primary-900 text-[length:var(--paragraph-p2-semi-bold-font-size)] tracking-[var(--paragraph-p2-semi-bold-letter-spacing)] leading-[var(--paragraph-p2-semi-bold-line-height)] [font-style:var(--paragraph-p2-semi-bold-font-style)]">
              Centro
            </span>
          </div>

          {/* Professional section with user icon */}
          <div className="flex items-center justify-center gap-3 mb-8">
            <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center">
              <div className="w-6 h-6 bg-primary-500 rounded-full flex items-center justify-center">
                <div className="w-3 h-3 bg-white rounded-full"></div>
              </div>
            </div>
            <span className="font-paragraph-p2-semi-bold font-[number:var(--paragraph-p2-semi-bold-font-weight)] text-primary-900 text-[length:var(--paragraph-p2-semi-bold-font-size)] tracking-[var(--paragraph-p2-semi-bold-letter-spacing)] leading-[var(--paragraph-p2-semi-bold-line-height)] [font-style:var(--paragraph-p2-semi-bold-font-style)]">
              Profesional
            </span>
          </div>

          {/* Appointment details */}
          <div className="space-y-4 mb-8 flex flex-col items-center">
            <div className="flex items-center gap-3 justify-center">
              <PlusIcon className="w-5 h-5 text-gray-500" />
              <span className="font-paragraph-p3 font-[number:var(--paragraph-p3-font-weight)] text-primary-900 text-[length:var(--paragraph-p3-font-size)] tracking-[var(--paragraph-p3-letter-spacing)] leading-[var(--paragraph-p3-line-height)] [font-style:var(--paragraph-p3-font-style)]">
                Tratamiento
              </span>
            </div>

            <div className="flex items-center gap-3 justify-center">
              <VideoIcon className="w-5 h-5 text-gray-500" />
              <span className="font-paragraph-p3 font-[number:var(--paragraph-p3-font-weight)] text-primary-900 text-[length:var(--paragraph-p3-font-size)] tracking-[var(--paragraph-p3-letter-spacing)] leading-[var(--paragraph-p3-line-height)] [font-style:var(--paragraph-p3-font-style)]">
                Modalidad
              </span>
            </div>

            <div className="flex items-center gap-3 justify-center">
              <CalendarIcon className="w-5 h-5 text-gray-500" />
              <span className="font-paragraph-p3 font-[number:var(--paragraph-p3-font-weight)] text-primary-900 text-[length:var(--paragraph-p3-font-size)] tracking-[var(--paragraph-p3-letter-spacing)] leading-[var(--paragraph-p3-line-height)] [font-style:var(--paragraph-p3-font-style)]">
                Fecha y hora
              </span>
            </div>

            <div className="flex items-center gap-3 justify-center">
              <MapPinIcon className="w-5 h-5 text-gray-500" />
              <span className="font-paragraph-p3 font-[number:var(--paragraph-p3-font-weight)] text-primary-900 text-[length:var(--paragraph-p3-font-size)] tracking-[var(--paragraph-p3-letter-spacing)] leading-[var(--paragraph-p3-line-height)] [font-style:var(--paragraph-p3-font-style)]">
                Dirección
              </span>
            </div>

            <div className="flex items-center gap-3 justify-center">
              <PhoneIcon className="w-5 h-5 text-gray-500" />
              <span className="font-paragraph-p3 font-[number:var(--paragraph-p3-font-weight)] text-primary-900 text-[length:var(--paragraph-p3-font-size)] tracking-[var(--paragraph-p3-letter-spacing)] leading-[var(--paragraph-p3-line-height)] [font-style:var(--paragraph-p3-font-style)]">
                Teléfono
              </span>
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex gap-4 justify-center">
            <Button 
              variant="outline"
              className="px-4 py-2 bg-primary-100 text-primary-800 rounded-3xl hover:bg-primary-200 border-0"
              onClick={handleBackToHome}
            >
              <span className="font-paragraph-p1-semibold">
                Volver a la página de inicio
              </span>
            </Button>

            <Button 
              variant="ghost"
              className="flex items-center gap-2 text-primary-900 hover:bg-primary-100 px-4 py-2 rounded-3xl border border-gray-300"
              onClick={handleAddToCalendar}
            >
              <span className="font-paragraph-p3 font-[number:var(--paragraph-p3-font-weight)] text-[length:var(--paragraph-p3-font-size)] tracking-[var(--paragraph-p3-letter-spacing)] leading-[var(--paragraph-p3-line-height)] [font-style:var(--paragraph-p3-font-style)]">
                Añadir cita a tu calendario
              </span>
              <ChevronRightIcon className="w-4 h-4" />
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