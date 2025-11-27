import { registerPlugin, Capacitor } from '@capacitor/core';
import type { GhostSensorsPlugin } from '@/plugins/index';

export const GhostSensors = registerPlugin<GhostSensorsPlugin>('GhostSensors');

// Debug helper
export function debugGhostSensorsAvailability() {
  const cap = (window as any).Capacitor;
  console.log('[Cap] plugins:', Object.keys(cap?.Plugins || {}));
  console.log('[Cap] GhostSensors exists:', !!cap?.Plugins?.GhostSensors);
  console.log('[GhostSensors] isPluginAvailable=', Capacitor.isPluginAvailable('GhostSensors'));
  console.log('[GhostSensors] Platform=', Capacitor.getPlatform());
  console.log('[GhostSensors] Native platform=', Capacitor.isNativePlatform());
  return Capacitor.isPluginAvailable('GhostSensors');
}