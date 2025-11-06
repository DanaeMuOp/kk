import React, { createContext, useContext, useState, ReactNode } from 'react';

interface FilterState {
  specialty: string;
  distance: string;
  modality: string;
  services: string[];
  genders: string[];
  dateRange: { start: Date | null; end: Date | null };
  timeFrom: string;
  timeTo: string;
  priceRange: [number, number];
}

interface FiltersContextType {
  filters: FilterState;
  setFilters: (filters: FilterState) => void;
  appliedFiltersCount: number;
}

const defaultFilters: FilterState = {
  specialty: "",
  distance: "",
  modality: "",
  services: [],
  genders: [],
  dateRange: { start: null, end: null },
  timeFrom: "05:00 AM",
  timeTo: "06:00 AM",
  priceRange: [35000, 100000],
};

const FiltersContext = createContext<FiltersContextType | undefined>(undefined);

export const useFilters = () => {
  const context = useContext(FiltersContext);
  if (context === undefined) {
    throw new Error('useFilters must be used within a FiltersProvider');
  }
  return context;
};

interface FiltersProviderProps {
  children: ReactNode;
}

export const FiltersProvider: React.FC<FiltersProviderProps> = ({ children }) => {
  const [filters, setFilters] = useState<FilterState>(defaultFilters);

  const countAppliedFilters = () => {
    let count = 0;
    
    if (filters.specialty) count++;
    if (filters.distance) count++;
    if (filters.modality) count++;
    if (filters.services.length > 0) count++;
    if (filters.genders.length > 0) count++;
    if (filters.dateRange.start && filters.dateRange.end) count++;
    if (filters.timeFrom !== "05:00 AM" || filters.timeTo !== "06:00 AM") count++;
    if (filters.priceRange[0] !== 35000 || filters.priceRange[1] !== 100000) count++;
    
    return count;
  };

  const appliedFiltersCount = countAppliedFilters();

  return (
    <FiltersContext.Provider value={{ filters, setFilters, appliedFiltersCount }}>
      {children}
    </FiltersContext.Provider>
  );
};

