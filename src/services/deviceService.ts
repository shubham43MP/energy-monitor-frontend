import { api } from './api';

export const getDevices = async () => {
  const res = await api.get('/devices');
  return res.data.devices;
};

export const fetchTelemetryData = async (deviceId: string) => {
  const res = await api.get(`/telemetry?deviceId=${deviceId}`);
  return res.data.data;
};
