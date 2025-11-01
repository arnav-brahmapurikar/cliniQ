// src/context/PatientContext.tsx
import { createContext, useState, useContext, type ReactNode } from "react";

export interface Patient {
  id: string;
  name: string;
  age: number;
  gender: string;
}

interface PatientContextType {
  patient: Patient | null;
  setPatient: (p: Patient | null) => void;
}

const PatientContext = createContext<PatientContextType>({
  patient: null,
  setPatient: () => {},
});

export const usePatient = () => useContext(PatientContext);

export const PatientProvider = ({ children }: { children: ReactNode }) => {
  const [patient, setPatient] = useState<Patient | null>(null);

  return (
    <PatientContext.Provider value={{ patient, setPatient }}>
      {children}
    </PatientContext.Provider>
  );
};
