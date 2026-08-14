"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

export type EmergencyWorkflowStatus =
  | "idle"
  | "reported"
  | "triaged"
  | "dispatched"
  | "en_route"
  | "on_scene"
  | "patient_onboard"
  | "arrived_hospital"
  | "completed";

export interface Vitals {
  hr: number;
  bp: string;
  spo2: number;
  temp: string;
}

export interface HospitalCheckitem {
  id: number;
  label: string;
  checked: boolean;
}

export interface EmergencyCase {
  caseId: string;
  patientName: string;
  patientInfo: string;
  emergencyType: string;
  selectedOption: string;
  priority: "CRITICAL" | "HIGH" | "MODERATE";
  location: string;
  assignedUnit: string;
  vehicleType: string;
  driverName: string;
  driverPhone: string;
  eta: string;
  distance: string;
  targetHospital: string;
  traumaBay: string;
  status: EmergencyWorkflowStatus;
  vitals: Vitals;
  triageAnswers: {
    whatHappened: string;
    isConscious: string;
    isBreathing: string;
    peopleCount: string;
  };
  timeline: {
    received: boolean;
    triageDone: boolean;
    unitAssigned: boolean;
    driverNotified: boolean;
    hospitalPreparing: boolean;
    patientInTransit: boolean;
    arrivedHospital: boolean;
  };
  hospitalChecklist: HospitalCheckitem[];
}

interface EmergencyContextType {
  emergencyCase: EmergencyCase;
  reportEmergency: (option: string) => void;
  completeTriage: (answers: {
    whatHappened: string;
    isConscious: string;
    isBreathing: string;
    peopleCount: string;
  }) => void;
  dispatchAmbulance: () => void;
  updateDriverStatus: (
    status: "en_route" | "on_scene" | "patient_onboard" | "arrived_hospital"
  ) => void;
  toggleHospitalCheckitem: (id: number) => void;
  resetCase: () => void;
}

const initialCase: EmergencyCase = {
  caseId: "EMG-2048",
  patientName: "Rajesh Kumar",
  patientInfo: "Male, 54y • Blood Group O+",
  emergencyType: "Chest pain & difficulty breathing",
  selectedOption: "Chest Pain",
  priority: "CRITICAL",
  location: "Sector 29, Main Arterial Road (GPS Detected)",
  assignedUnit: "ALS-204",
  vehicleType: "Advanced Life Support (ALS)",
  driverName: "Arjun K.",
  driverPhone: "+91 98765 12044",
  eta: "6 min",
  distance: "2.8 km",
  targetHospital: "CityCare Emergency Centre",
  traumaBay: "TB-03",
  status: "dispatched",
  vitals: {
    hr: 124,
    bp: "145/90",
    spo2: 94,
    temp: "98.6°F",
  },
  triageAnswers: {
    whatHappened: "Severe chest pain + difficulty breathing",
    isConscious: "Yes, conscious but in distress",
    isBreathing: "No, rapid heavy breathing",
    peopleCount: "1 person",
  },
  timeline: {
    received: true,
    triageDone: true,
    unitAssigned: true,
    driverNotified: true,
    hospitalPreparing: true,
    patientInTransit: false,
    arrivedHospital: false,
  },
  hospitalChecklist: [
    { id: 1, label: "Cardiac Cath Lab pre-warmed & standby", checked: true },
    { id: 2, label: "On-Duty Interventional Cardiologist alerted", checked: true },
    { id: 3, label: "Trauma Bay TB-03 reserved & prepped with ventilator", checked: true },
    { id: 4, label: "Blood Bank O Positive crossmatch ready", checked: false },
    { id: 5, label: "ECG Telemetry waveform verified by ER Physician", checked: true },
  ],
};

const EmergencyContext = createContext<EmergencyContextType | undefined>(undefined);

export function EmergencyProvider({ children }: { children: React.ReactNode }) {
  const [emergencyCase, setEmergencyCase] = useState<EmergencyCase>(initialCase);

  // Vitals simulation effect
  useEffect(() => {
    const interval = setInterval(() => {
      setEmergencyCase((prev) => ({
        ...prev,
        vitals: {
          ...prev.vitals,
          hr: 120 + Math.floor(Math.random() * 8) - 4,
          spo2: Math.min(99, Math.max(92, prev.vitals.spo2 + (Math.random() > 0.5 ? 1 : -1))),
        },
      }));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const reportEmergency = (option: string) => {
    setEmergencyCase((prev) => ({
      ...prev,
      selectedOption: option,
      emergencyType: option === "Chest Pain" ? "Chest pain & difficulty breathing" : option,
      status: "reported",
      timeline: {
        ...prev.timeline,
        received: true,
        triageDone: false,
        unitAssigned: false,
        driverNotified: false,
        hospitalPreparing: false,
      },
    }));
  };

  const completeTriage = (answers: {
    whatHappened: string;
    isConscious: string;
    isBreathing: string;
    peopleCount: string;
  }) => {
    setEmergencyCase((prev) => ({
      ...prev,
      triageAnswers: answers,
      status: "triaged",
      timeline: {
        ...prev.timeline,
        received: true,
        triageDone: true,
      },
    }));
  };

  const dispatchAmbulance = () => {
    setEmergencyCase((prev) => ({
      ...prev,
      status: "dispatched",
      timeline: {
        ...prev.timeline,
        received: true,
        triageDone: true,
        unitAssigned: true,
        driverNotified: true,
        hospitalPreparing: true,
      },
    }));
  };

  const updateDriverStatus = (
    status: "en_route" | "on_scene" | "patient_onboard" | "arrived_hospital"
  ) => {
    setEmergencyCase((prev) => {
      let updatedTimeline = { ...prev.timeline };
      if (status === "en_route") {
        updatedTimeline.driverNotified = true;
      } else if (status === "on_scene") {
        updatedTimeline.driverNotified = true;
      } else if (status === "patient_onboard") {
        updatedTimeline.patientInTransit = true;
      } else if (status === "arrived_hospital") {
        updatedTimeline.arrivedHospital = true;
      }

      return {
        ...prev,
        status,
        timeline: updatedTimeline,
      };
    });
  };

  const toggleHospitalCheckitem = (id: number) => {
    setEmergencyCase((prev) => ({
      ...prev,
      hospitalChecklist: prev.hospitalChecklist.map((item) =>
        item.id === id ? { ...item, checked: !item.checked } : item
      ),
    }));
  };

  const resetCase = () => {
    setEmergencyCase(initialCase);
  };

  return (
    <EmergencyContext.Provider
      value={{
        emergencyCase,
        reportEmergency,
        completeTriage,
        dispatchAmbulance,
        updateDriverStatus,
        toggleHospitalCheckitem,
        resetCase,
      }}
    >
      {children}
    </EmergencyContext.Provider>
  );
}

export function useEmergency() {
  const context = useContext(EmergencyContext);
  if (!context) {
    throw new Error("useEmergency must be used within an EmergencyProvider");
  }
  return context;
}
