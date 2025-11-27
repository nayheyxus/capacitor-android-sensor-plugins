import { registerPlugin } from '@capacitor/core';

export interface StartOptions {
  language?: string;
  maxResults?: number;
  silenceTimeout?: number;
  partialSilenceTimeout?: number;
}

export type ResultPayload = { matches: string[]; isFinal: boolean };
export type LevelPayload = { db: number };
export type StatePayload = { listening: boolean };
export type ErrorPayload = { code: number; message: string };

export const SpeechLite = registerPlugin<{
  available(): Promise<{ available: boolean }>;
  isAvailable(): Promise<{ available: boolean }>;
  checkPermissions(): Promise<{ speechRecognition: 'granted'|'denied'|'prompt' }>;
  requestPermissions(): Promise<{ speechRecognition: 'granted'|'denied' }>;
  startListening(opts?: StartOptions): Promise<{ listening: boolean }>;
  stopListening(): Promise<void>;
  cancelListening(): Promise<void>;
  addListener(eventName: 'partialResults', listener: (p: ResultPayload) => void): Promise<any>;
  addListener(eventName: 'result', listener: (p: ResultPayload) => void): Promise<any>;
  addListener(eventName: 'audioLevel', listener: (p: LevelPayload) => void): Promise<any>;
  addListener(eventName: 'listeningState', listener: (p: StatePayload) => void): Promise<any>;
  addListener(eventName: 'error', listener: (p: ErrorPayload) => void): Promise<any>;
}>('SpeechLite', {
  web: () => ({
    available: async () => ({ available: false }),
    isAvailable: async () => ({ available: false }),
    checkPermissions: async () => ({ speechRecognition: 'denied' as const }),
    requestPermissions: async () => ({ speechRecognition: 'denied' as const }),
    startListening: async () => ({ listening: false }),
    stopListening: async () => {},
    cancelListening: async () => {},
    addListener: async () => ({ remove: async () => {} })
  })
});
