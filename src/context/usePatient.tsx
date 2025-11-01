import React, { createContext, useContext, useState, type ReactNode } from "react";

export interface Patient {
  id: string;
  name: string;
  gender: string;
  age: number;
  email : string;
}

interface PatientContextType {
  patient: Patient | null;
  setPatient: (patient: Patient | null) => void;
}

const PatientContext = createContext<PatientContextType | undefined>(undefined);

export const PatientProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [patient, setPatient] = useState<Patient | null>(null);

  return (
    <PatientContext.Provider value={{ patient, setPatient }}>
      {children}
    </PatientContext.Provider>
  );
};

export const usePatient = (): PatientContextType => {
  const context = useContext(PatientContext);
  if (!context) throw new Error("usePatient must be used within PatientProvider");
  return context;
};
