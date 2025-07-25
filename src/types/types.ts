export type TelemetryEntry = {
  deviceId: number;
  energyWatts: number;
  timestamp: string;
};

export type Device = {
  id: string;
  name: string;
  type: string;
};
