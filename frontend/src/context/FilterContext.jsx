import { createContext, useContext, useState, useCallback, useMemo } from "react";

const FilterContext = createContext(null);

const EMPTY_FILTERS = {
  country: "",
  genre: "",
  rating: "",
  director: "",
  contentType: "",
  yearFrom: "",
  yearTo: "",
  durationMin: "",
  durationMax: "",
  search: "",
};

export function FilterProvider({ children }) {
  const [filters, setFilters] = useState(EMPTY_FILTERS);

  const updateFilter = useCallback((key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  }, []);

  const resetFilters = useCallback(() => setFilters(EMPTY_FILTERS), []);

  const activeFilterCount = useMemo(
    () => Object.values(filters).filter((v) => v !== "" && v != null).length,
    [filters]
  );

  const value = { filters, updateFilter, resetFilters, activeFilterCount };

  return <FilterContext.Provider value={value}>{children}</FilterContext.Provider>;
}

export function useFilters() {
  const ctx = useContext(FilterContext);
  if (!ctx) throw new Error("useFilters must be used within a FilterProvider");
  return ctx;
}
