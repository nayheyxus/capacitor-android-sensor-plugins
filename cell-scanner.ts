import { registerPlugin } from '@capacitor/core';

/**
 * 📶 Cell Scanner Plugin Interface
 * Real-time Cell Tower RSSI (LTE/5G/GSM) for presence detection
 */
export interface CellScannerPlugin {
  /**
   * Check if Cell scanning permissions are granted
   */
  hasPermission(): Promise<{ hasPermission: boolean }>;
  
  /**
   * Request Cell scanning permissions
   * Requires: ACCESS_FINE_LOCATION, READ_PHONE_STATE
   */
  requestPermission(): Promise<{ granted: boolean }>;
  
  /**
   * Get LIVE Cell Results (serving cell + neighbor towers)
   * Throttled to 2s minimum between calls
   * Returns: serving cell + top 10 neighbors (sorted by dBm)
   */
  getCellResults(): Promise<{
    serving?: {
      dbm: number;
      asu: number;
      level: number;
      type: string;
    };
    neighbors: Array<{
      dbm: number;
      asu: number;
      level: number;
      type: string;
    }>;
    neighbor1_rssi?: number;
    neighbor2_rssi?: number;
    neighbor3_rssi?: number;
    totalCount: number;
    timestamp: number;
  }>;
  
  /**
   * Start monitoring (optional - for consistency with WifiScanner)
   */
  startMonitoring(): Promise<{ monitoring: boolean }>;
  
  /**
   * Stop monitoring (optional)
   */
  stopMonitoring(): Promise<{ monitoring: boolean }>;
}

const CellScanner = registerPlugin<CellScannerPlugin>('CellScanner');

export default CellScanner;
