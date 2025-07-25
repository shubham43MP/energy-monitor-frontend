import type { TelemetryEntry } from '../pages/CreateTelemetry';
import { api } from './api';

export const getDevices = async () => {
  const res = await api.get('/devices');
  return res.data.devices;
};

export const createDevice = async (device: { name: string; type: string }) => {
  const res = await api.post('/device/create', device);
  return res.data;
};
export const fetchTelemetryData = async (deviceId: string, days: number) => {
  const res = await api.get(`/usage/${deviceId}?days=${days}`);
  return res.data;
};

export const uploadTelemetryData = async (entries: TelemetryEntry[]) => {
  const res = await api.post('/data/create', { entries });
  return res.data;
};
