import React, { createContext, useContext, useState } from 'react';

const ProtectionContext = createContext();

export const ProtectionProvider = ({ children }) => {
  const [activePlan, setActivePlan] = useState('STANDARD');
  const [protectedEarnings, setProtectedEarnings] = useState(1450);
  const [status, setStatus] = useState('Fully Protected');

  return (
    <ProtectionContext.Provider value={{ activePlan, protectedEarnings, status }}>
      {children}
    </ProtectionContext.Provider>
  );
};

export const useProtection = () => useContext(ProtectionContext);
