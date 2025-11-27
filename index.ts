/**
 * Ghost Sensors Plugin Interface
 * TypeScript definitions for the native Ghost Sensors plugin
 */

export interface SensorData {
  type: string;
  value: number;
  timestamp?: number;
}

export interface SensorSnapshot {
  light: number; 
  hasLightSensor: boolean;
  temperature: number; 
  hasTempSensor: boolean;
  magnetic: number; 
  hasMagneticSensor: boolean;
  pressure: number; 
  hasPressureSensor: boolean;
  cellSignal: number;
  battery: number;
}

export interface GhostSensorsPlugin {
  /**
   * Test connectivity to native plugin
   */
  ping(): Promise<{ ok: boolean }>;

  /**
   * Request necessary permissions
   */
  requestPermissions(): Promise<void>;

  /**
   * Start sensor monitoring and updates
   */
  startSensorUpdates(): Promise<void>;

  /**
   * Stop sensor monitoring
   */
  stopSensorUpdates(): Promise<void>;

  /**
   * Get current sensor readings
   */
  getCurrentSensorData(): Promise<SensorSnapshot>;

  /**
   * Add listener for sensor updates
   */
  addListener(eventName: 'sensorUpdate', listenerFunc: (data: SensorData) => void): Promise<any>;

  /**
   * Remove all listeners
   */
  removeAllListeners(): Promise<void>;
}

// Export WiFi and Cell Scanner plugins
export { default as WifiScanner } from './wifi-scanner';
export { default as CellScanner } from './cell-scanner';
export type { WifiScannerPlugin } from './wifi-scanner';
export type { CellScannerPlugin } from './cell-scanner';