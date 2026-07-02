'use client';

import React, { createContext, useContext, useState } from 'react';

type AIStatus = 'idle' | 'scanning' | 'success' | 'error' | 'typing';

interface AuthAIContextType {
  status: AIStatus;
  setStatus: (status: AIStatus) => void;
  focusedField: string | null;
  setFocusedField: (field: string | null) => void;
}

const AuthAIContext = createContext<AuthAIContextType | undefined>(undefined);

export const AuthAIProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [status, setStatus] = useState<AIStatus>('idle');
  const [focusedField, setFocusedField] = useState<string | null>(null);

  return (
    <AuthAIContext.Provider value={{ status, setStatus, focusedField, setFocusedField }}>
      {children}
    </AuthAIContext.Provider>
  );
};

export const useAuthAI = () => {
  const context = useContext(AuthAIContext);
  if (context === undefined) {
    throw new Error('useAuthAI must be used within an AuthAIProvider');
  }
  return context;
};
