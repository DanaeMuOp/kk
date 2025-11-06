// Create a new file, e.g., components/NoAppointments/NoAppointments.tsx

import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent } from './ui/card'; // Adjust path if needed
import { Button } from './ui/button'; // Adjust path if needed
import { CalendarIcon } from 'lucide-react'; // Make sure lucide-react is installed

export const NoPasadas = (): JSX.Element => {
  const navigate = useNavigate();

  const handleReserveClick = () => {
    // Navigate to the page where users can book appointments
    // Adjust the path as needed, e.g., '/search-results' or '/'
    navigate('/');
  };

  return (
    <Card className="bg-white rounded-xl shadow-sm border border-gray-200 w-full max-w-lg mx-auto mt-10">
      <CardContent className="p-8 flex flex-col items-center justify-center gap-6 text-center min-h-[200px]">
        {/* Calendar Icon - Placeholder, replace with actual icon if available */}
        {/* If using lucide-react: */}
        <CalendarIcon className="w-12 h-12 text-[#BBCAC0]" />
        {/* Or use an img tag if you have an SVG/PNG */}
        {/* <img src="/path/to/calendar-icon.svg" alt="Calendar" className="w-12 h-12 text-gray-400" /> */}

{/* --- Aquí está el cambio --- */}
        <p className="text-lg font-medium text-[#2E3D33]">
          No tienes ninguna
          <br /> {/* Salto de línea */}
          cita agendada anteriormente
        </p>
        {/* --- Fin del cambio --- */}

        <Button
          onClick={handleReserveClick}
          variant="outline"
          className="px-5 py-2 border border-primary-300 text-[#3C5043] bg-[#D3E0D7] hover:bg-primary-100 rounded-full text-sm"
        >
          Quiero reservar una cita
        </Button>
      </CardContent>
    </Card>
  );
};

// Optional: Create an index file components/NoAppointments/index.ts
// export { NoAppointments } from './NoAppointments';