import { deviceApi } from '.';
import type { TelemetryEntry } from '../types/types';

export const getDevices = async () => {
  const res = await deviceApi.get('/devices');
  return res.data.devices;
};

export const createDevice = async (device: { name: string; type: string }) => {
  const res = await deviceApi.post('/device/create', device);
  return res.data;
};
export const fetchTelemetryData = async (deviceId: string, days: number) => {
  const res = await deviceApi.get(`/usage/${deviceId}?days=${days}`);
  return res.data;
};

export const uploadTelemetryData = async (entries: TelemetryEntry[]) => {
  const res = await deviceApi.post('/data/create', { entries });
  return res.data;
};
