"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

interface AppContextType {
  isDemoModalOpen: boolean;
  openDemoModal: () => void;
  closeDemoModal: () => void;
  isExitIntentOpen: boolean;
  openExitIntent: () => void;
  closeExitIntent: () => void;
  isResourceModalOpen: boolean;
  activeResource: string | null;
  openResourceModal: (resourceTitle: string) => void;
  closeResourceModal: () => void;
  demoSource: string;
  setDemoSource: (source: string) => void;
  slotsRemaining: number;
  decrementSlots: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isDemoModalOpen, setIsDemoModalOpen] = useState(false);
  const [isExitIntentOpen, setIsExitIntentOpen] = useState(false);
  const [isResourceModalOpen, setIsResourceModalOpen] = useState(false);
  const [activeResource, setActiveResource] = useState<string | null>(null);
  const [demoSource, setDemoSource] = useState<string>("general");
  const [slotsRemaining, setSlotsRemaining] = useState(8);

  const openDemoModal = () => setIsDemoModalOpen(true);
  const closeDemoModal = () => setIsDemoModalOpen(false);

  const openExitIntent = () => setIsExitIntentOpen(true);
  const closeExitIntent = () => setIsExitIntentOpen(false);

  const openResourceModal = (resourceTitle: string) => {
    setActiveResource(resourceTitle);
    setIsResourceModalOpen(true);
  };
  const closeResourceModal = () => {
    setActiveResource(null);
    setIsResourceModalOpen(false);
  };

  const decrementSlots = () => {
    setSlotsRemaining((prev) => (prev > 2 ? prev - 1 : prev));
  };

  // Simulate scarcity countdown
  useEffect(() => {
    const interval = setInterval(() => {
      if (Math.random() > 0.7) {
        decrementSlots();
      }
    }, 45000);
    return () => clearInterval(interval);
  }, []);

  return (
    <AppContext.Provider
      value={{
        isDemoModalOpen,
        openDemoModal,
        closeDemoModal,
        isExitIntentOpen,
        openExitIntent,
        closeExitIntent,
        isResourceModalOpen,
        activeResource,
        openResourceModal,
        closeResourceModal,
        demoSource,
        setDemoSource,
        slotsRemaining,
        decrementSlots,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error("useAppContext must be used within an AppProvider");
  }
  return context;
};
