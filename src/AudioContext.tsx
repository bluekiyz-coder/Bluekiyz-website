import React, { createContext, useContext } from 'react';
import { useAudio } from './hooks/useAudio';

const AudioContext = createContext<ReturnType<typeof useAudio> | null>(null);

export const AudioProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const audio = useAudio();
  return (
    <AudioContext.Provider value={audio}>
      {children}
    </AudioContext.Provider>
  );
};

export const useAudioContext = () => {
  const context = useContext(AudioContext);
  if (!context) throw new Error('useAudioContext must be used within AudioProvider');
  return context;
};
