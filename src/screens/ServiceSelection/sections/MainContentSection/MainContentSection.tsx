import {
  ChevronRightIcon,
  ClockIcon,
  FacebookIcon,
  InstagramIcon,
  LinkedinIcon,
  MapPinIcon,
  PhoneIcon,
  InfoIcon, // <-- AÑADIDO
  XIcon,      // <-- AÑADIDO // Importado PhoneIcon
} from "lucide-react";
import React from "react";
import { useNavigate } from "react-router-dom";
import { Badge } from "../../../../components/ui/badge";
import { Button } from "../../../../components/ui/button";
import { Card, CardContent } from "../../../../components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "../../../../components/ui/tabs";

export const MainContentSection = (): JSX.Element => {
  const [selectedServices, setSelectedServices] = React.useState<string[]>([]);
  const [isBannerDismissed, setIsBannerDismissed] = React.useState(true); // <-- NUEVO ESTADO (inicia oculto)
  const navigate = useNavigate();

  // Breadcrumb steps data
  const breadcrumbSteps = [
    { label: "Selección tratamiento", active: true },
    { label: "Selección horario", active: false },
    { label: "Inicia sesión", active: false },
    { label: "Confirmación y pago", active: false },
  ];

  // Service categories data
// Service categories data
  const serviceCategories = [
    { name: "Todos", active: true },
  ];

  // Services data (Actualizado para coincidir con el diseño de Figma)
  const services = [
    {
      id: "medicina-china",
      name: 'Sesión de "(nombre del servicio)"',
      duration: "Duración",
      modality: "Modalidad", // Cambiado de weight a modality
      price: 50000,
    },
    {
      id: "dragon-fuego",
      name: 'Sesión de "(nombre del servicio)"',
      duration: "Duración",
      modality: "Modalidad", // Cambiado de weight a modality
      price: 35000,
    },
    {
      id: "tratamiento-1",
      name: 'Sesión de "(nombre del servicio)"',
      duration: "Duración",
      modality: "Modalidad", // Cambiado de weight a modality
      price: 25000,
    },
  ];

  // Social media links
  const socialLinks = [
    { name: "Instagram", icon: <InstagramIcon className="w-5 h-5" /> },
    { name: "Facebook", icon: <FacebookIcon className="w-5 h-5" /> },
    { name: "Lindkedin", icon: <LinkedinIcon className="w-5 h-5" /> },
  ];

  // --- FUNCIÓN MODIFICADA ---
  const handleServiceToggle = (serviceId: string) => {
    setSelectedServices((prev) => {
      if (prev.includes(serviceId)) {
        // Lógica para ELIMINAR
        const newSelection = prev.filter((id) => id !== serviceId);
        if (newSelection.length === 0) {
          setIsBannerDismissed(true); // Ocultar si el carrito está vacío
        }
        return newSelection;
      } else {
        // Lógica para AÑADIR
        setIsBannerDismissed(false); // Mostrar/Resetear el banner al añadir
        return [...prev, serviceId];
      }
    });
  };

  const getSelectedServicesData = () => {
    return services.filter((service) => selectedServices.includes(service.id));
  };

  const getTotalPrice = () => {
    return getSelectedServicesData().reduce(
      (total, service) => total + service.price,
      0
    );
  };

  const handleConfirm = () => {
    navigate("/schedule-selection");
  };

    // --- VARIABLE NUEVA ---
  // Variable derivada para mostrar el banner
  const showBanner = selectedServices.length > 0 && !isBannerDismissed;
  // --- FIN VARIABLE NUEVA ---

  return (
    <section className="flex flex-col items-start gap-6 pt-24 pb-0 px-16 relative w-full">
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
      <Card className="w-full border border-solid border-[#dcdce2] shadow-[0px_0px_8px_rgba(0,0,0,0.1)] rounded-lg bg-white">
        <CardContent className="flex p-0 h-[144px] gap-6">
          <div className="w-[166px] h-full">
            <img
              className="h-full w-full object-cover rounded-l-lg"
              alt="Professional"
              src="/9ed8871431e38c555a92361057be591190379d9c.jpg"
            />
          </div>

          <div className="flex flex-1 py-3 pr-3 pl-0 gap-4">
            <div className="flex flex-col gap-2 flex-grow">
              <div className="flex flex-col w-[317px] gap-2">
                <h6 className="font-heading-h6 font-[number:var(--heading-h6-font-weight)] text-primary-900 text-[length:var(--heading-h6-font-size)] tracking-[var(--heading-h6-letter-spacing)] leading-[var(--heading-h6-line-height)] [font-style:var(--heading-h6-font-style)]">
                  Profesional
                </h6>
                <p className="font-paragraph-p2-semi-bold font-[number:var(--paragraph-p2-semi-bold-font-weight)] text-black text-[length:var(--paragraph-p2-semi-bold-font-size)] tracking-[var(--paragraph-p2-semi-bold-letter-spacing)] leading-[var(--paragraph-p2-semi-bold-line-height)] [font-style:var(--paragraph-p2-semi-bold-font-style)]">
                  Especialidad
                </p>
                <p className="text-sm font-medium text-primary-900">
                  Técnica, Técnica, Técnica, Técnica, Técnica, Técnica, Técnica,
                  Técnica, Técnica...
                </p>
              </div>
              <Button
                variant="link"
                className="[font-family:'Inter',Helvetica] font-semibold text-shadow-800 text-xs underline h-auto p-0 justify-start"
              >
                Ver perfil profesional
              </Button>
            </div>

            <div className="flex flex-col gap-3 pr-80 pl-80">
              <h6 className="font-paragraph-p2-semi-bold font-[number:var(--paragraph-p2-semi-bold-font-weight)] text-primary-900 text-[length:var(--paragraph-p2-semi-bold-font-size)] tracking-[var(--paragraph-p2-semi-bold-letter-spacing)] leading-[var(--paragraph-p2-semi-bold-line-height)] [font-style:var(--paragraph-p2-semi-bold-font-style)]">
                Descripción
              </h6>

              <p className="w-full max-w-[492px] text-xs font-normal text-primary-900">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit ut
                aliquam, purus sit amet luctus venenatis, lectus magna fringilla
                urna, porttitor, Lorem ipsum dolor sit amet, consectetur
                adipiscing elit ut aliquam, purus sit amet ...
              </p>

              <div className="flex items-center gap-2.5">
                {socialLinks.map((link, index) => (
                  <Badge
                    key={index}
                    variant="outline"
                    className="flex gap-2 items-center rounded-3xl bg-transparent border-none p-0"
                  >
                    <span className="font-semibold text-shadow-800 text-sm leading-5 [font-family:'Inter',Helvetica]">
                      {link.name}
                    </span>
                    {link.icon}
                  </Badge>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-1 w-[162px] flex-shrink-0">
              <div className="flex items-start gap-2.5">
                <MapPinIcon className="w-6 h-6 text-black" />
                <span className="font-normal text-black text-xs leading-5 underline">
                  Antonio varas 320, Providencia
                </span>
              </div>

              <div className="flex items-center gap-2.5">
                <PhoneIcon className="w-6 h-6 text-black" />
                <span className="font-normal text-black text-xs leading-5">
                  Teléfono
                </span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

            {/* --- CÓDIGO NUEVO: BANNER DE FEEDBACK --- */}
      {showBanner && (
        <div className="flex w-full h-[41px] rounded-lg shadow-[0px_0px_8px_rgba(0,0,0,0.1)] overflow-hidden">
          {/* Icono (bg-[#738C7C] es Primary/500 de tu CSS) */}
          <div className="flex items-center justify-center w-10 h-full bg-[#738C7C] rounded-l-md flex-shrink-0">
            <InfoIcon className="w-6 h-6 text-white" />
          </div>

          {/* Contenido y botón de cierre */}
          <div className="flex-1 flex items-center justify-between px-4 bg-white rounded-r-md min-w-0">
            <p className="text-sm font-semibold text-primary-900 [font-family:'Inter',Helvetica] truncate">
              Para agendar un nuevo servicio, primero debe finalizar la reserva
              del servicio actualmente seleccionado
            </p>

            <button
              onClick={() => setIsBannerDismissed(true)}
              className="p-1 rounded-full hover:bg-gray-100 flex-shrink-0 ml-2"
            >
              {/* Color del icono 'X' (text-[#A1A1AA] es Zinc/400 de tu CSS) */}
              <XIcon className="w-4 h-4 text-[#A1A1AA]" />
            </button>
          </div>
        </div>
      )}
      {/* --- FIN CÓDIGO NUEVO --- */}

      {/* Services section */}
      <div className="flex items-start gap-8 w-full">
        {/* Left column - Service selection */}
        <div className="flex flex-col w-[686px] gap-3">
          {/* Service categories tabs */}
          <div className="px-4">
            <Tabs defaultValue="Todos" className="w-full">
              <TabsList className="bg-transparent p-0 h-auto gap-3 rounded-none w-full justify-start">
                {serviceCategories.map((category, index) => (
                  <TabsTrigger
                    key={index}
                    value={category.name}
                    className="px-0 py-2 data-[state=active]:border-b-[1.5px] data-[state=active]:border-primary-800 data-[state=active]:text-primary-800 data-[state=active]:shadow-none data-[state=active]:bg-transparent data-[state=inactive]:bg-transparent data-[state=inactive]:text-shadow-800 rounded-none bg-transparent"
                  >
                    <span className="font-medium text-sm [font-family:'Inter',Helvetica]">
                      {category.name}
                    </span>
                  </TabsTrigger>
                ))}
              </TabsList>
            </Tabs>
          </div>

          {/* Service list */}
          <div className="flex flex-col gap-6 w-full mt-0 mb-12 pb-9">
            {services.map((service, index) => {
              const isSelected = selectedServices.includes(service.id);
              return (
                <Card
                  key={index}
                  className="w-full border border-solid border-[#D4D4D8] shadow-none rounded-[4px] bg-white h-[126px] "
                >
                  <CardContent className="flex items-end justify-between px-4 py-2 gap-2">
                    <div className="flex flex-col gap-6">
                      {/* Frame 2603 */}
                      <div className="flex flex-col gap-2">
                        <h6 className="font-paragraph-p2-semi-bold font-[number:var(--paragraph-p2-semi-bold-font-weight)] text-primary-900 text-[length:var(--paragraph-p2-semi-bold-font-size)] tracking-[var(--paragraph-p2-semi-bold-letter-spacing)] leading-[var(--paragraph-p2-semi-bold-line-height)] [font-style:var(--paragraph-p2-semi-bold-font-style)]">
                          {service.name}
                        </h6>
                        <p className="font-paragraph-p3 font-[number:var(--paragraph-p3-font-weight)] text-primary-900 text-[length:var(--paragraph-p3-font-size)] tracking-[var(--paragraph-p3-letter-spacing)] leading-[var(--paragraph-p3-line-height)] [font-style:var(--paragraph-p3-font-style)]">
                          {service.duration}
                        </p>
                        <p className="font-paragraph-p3 font-[number:var(--paragraph-p3-font-weight)] text-primary-900 text-[length:var(--paragraph-p3-font-size)] tracking-[var(--paragraph-p3-letter-spacing)] leading-[var(--paragraph-p3-line-height)] [font-style:var(--paragraph-p3-font-style)]">
                          {service.modality}
                        </p>
                      </div>
                      {/* Valor */}
                      <p className="font-semibold text-xs text-black">
                        ${service.price.toLocaleString()}
                      </p>
                    </div>

                    <Button
                      variant="outline"
                      onClick={() => handleServiceToggle(service.id)}
                      className={`rounded-3xl border-none px-4 py-2 ${
                        isSelected
                          ? "bg-primary-900 text-white hover:bg-primary-800"
                          : "bg-primary-100 text-primary-800 hover:bg-primary-200"
                      }`}
                    >
                      <span className="font-semibold text-sm leading-5 [font-family:'Inter',Helvetica]">
                        {isSelected ? "Eliminar" : "Reservar"}
                      </span>
                      {isSelected ? (
                        <span className="ml-2 font-semibold">✕</span>
                      ) : (
                        <ChevronRightIcon className="w-5 h-5 ml-1" />
                      )}
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Right column - Selected services */}
        <Card className="flex-1 shadow-shadow-sm rounded-lg h-[475px] bg-white">
          <CardContent className="p-6 h-full">
            {selectedServices.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full gap-3">
                <p className="font-paragraph-p2-semi-bold font-[number:var(--paragraph-p2-semi-bold-font-weight)] text-primary-900 text-[length:var(--paragraph-p2-semi-bold-font-size)] text-center tracking-[var(--paragraph-p2-semi-bold-letter-spacing)] leading-[var(--paragraph-p2-semi-bold-line-height)] [font-style:var(--paragraph-p2-semi-bold-font-style)]">
                  No hay tratamientos seleccionados
                </p>
              </div>
            ) : (
              <div className="flex flex-col h-full">
                <div className="flex-1 flex flex-col gap-4">
                  {getSelectedServicesData().map((service, index) => (
                    <div
                      key={index}
                      className="flex flex-col gap-2 pb-4 border-b border-gray-200 last:border-b-0"
                    >
                      <div className="flex justify-between items-start">
                        <h6 className="font-paragraph-p2-semi-bold font-[number:var(--paragraph-p2-semi-bold-font-weight)] text-primary-900 text-[length:var(--paragraph-p2-semi-bold-font-size)] tracking-[var(--paragraph-p2-semi-bold-letter-spacing)] leading-[var(--paragraph-p2-semi-bold-line-height)] [font-style:var(--paragraph-p2-semi-bold-font-style)]">
                          {service.name}
                        </h6>
                        <span className="font-paragraph-p2-semi-bold font-[number:var(--paragraph-p2-semi-bold-font-weight)] text-primary-900 text-[length:var(--paragraph-p2-semi-bold-font-size)] tracking-[var(--paragraph-p2-semi-bold-letter-spacing)] leading-[var(--paragraph-p2-semi-bold-line-height)] [font-style:var(--paragraph-p2-semi-bold-font-style)]">
                          ${service.price.toLocaleString()}
                        </span>
                      </div>
                      <p className="font-paragraph-p3 font-[number:var(--paragraph-p3-font-weight)] text-primary-900 text-[length:var(--paragraph-p3-font-size)] tracking-[var(--paragraph-p3-letter-spacing)] leading-[var(--paragraph-p3-line-height)] [font-style:var(--paragraph-p3-font-style)]">
                        {service.duration}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Total section */}
                <div className="mt-auto">
                  <div className="flex justify-between items-center pt-4 border-t-2 border-primary-900">
                    <h6 className="font-paragraph-p2-semi-bold font-[number:var(--paragraph-p2-semi-bold-font-weight)] text-primary-900 text-[length:var(--paragraph-p2-semi-bold-font-size)] tracking-[var(--paragraph-p2-semi-bold-letter-spacing)] leading-[var(--paragraph-p2-semi-bold-line-height)] [font-style:var(--paragraph-p2-semi-bold-font-style)]">
                      Total
                    </h6>
                    <span className="font-paragraph-p2-semi-bold font-[number:var(--paragraph-p2-semi-bold-font-weight)] text-primary-900 text-[length:var(--paragraph-p2-semi-bold-font-size)] tracking-[var(--paragraph-p2-semi-bold-letter-spacing)] leading-[var(--paragraph-p2-semi-bold-line-height)] [font-style:var(--paragraph-p2-semi-bold-font-style)]">
                      ${getTotalPrice().toLocaleString()}
                    </span>
                  </div>

                  {/* Confirm button */}
                  <div className="flex justify-end mt-6">
                    <Button
                      className="px-6 py-2 bg-primary-900 text-white rounded-3xl hover:bg-primary-800"
                      onClick={handleConfirm}
                    >
                      <span className="font-medium text-sm leading-5 [font-family:'Inter',Helvetica]">
                        Confirmar
                      </span>
                      <ChevronRightIcon className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </section>
  );
};