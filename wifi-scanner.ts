import { registerPlugin } from '@capacitor/core';

/**
 * 📡 WiFi Scanner Plugin Interface
 * Real-time WiFi RSSI scanning for paranormal detection
 */
export interface WifiScannerPlugin {
  /**
   * Check if WiFi scanning permissions are granted
   */
  hasPermission(): Promise<{ hasPermission: boolean }>;
  
  /**
   * Request WiFi scanning permissions
   * Android 13+ uses NEARBY_WIFI_DEVICES (no location prompt!)
   */
  requestPermission(): Promise<{ granted: boolean }>;
  
  /**
   * Start WiFi scanning with event listeners
   */
  startScanning(): Promise<{ scanning: boolean }>;
  
  /**
   * Stop WiFi scanning
   */
  stopScanning(): Promise<{ scanning: boolean }>;
  
  /**
   * Get current WiFi scan results with deduplication and sorting
   * Returns: current connection + top 50 nearby APs (sorted by RSSI)
   */
  getScanResults(): Promise<{
    current?: {
      ssid: string;
      bssid: string;
      rssi: number;
      linkSpeed: number;
      frequency: number;
      connected: boolean;
    };
    networks: Array<{
      ssid: string;
      bssid: string;
      rssi: number;
      frequency: number;
      channel: number;
      band: string;
      capabilities: string;
      signalStrength: number;
    }>;
    top1_rssi?: number;
    top2_rssi?: number;
    top3_rssi?: number;
    count: number;
    timestamp: number;
  }>;
  
  /**
   * Trigger a new scan (throttled to 3s minimum)
   */
  triggerScan(): Promise<{ 
    scanTriggered: boolean;
    cached: boolean;
    nextScanInMs?: number;
  }>;
  
  /**
   * Add listener for scan complete events
   */
  addListener(
    eventName: 'wifiScanComplete',
    listenerFunc: (event: { 
      event: string;
      count: number;
      timestamp: number;
    }) => void
  ): Promise<any>;
}

const WifiScanner = registerPlugin<WifiScannerPlugin>('WifiScanner');

export default WifiScanner;
