import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getDevices } from '../services/deviceService';
import type { Device } from '../types/types';
import { ChatBot, SidebarLayout } from '../components';

export default function Devices() {
  const [devices, setDevices] = useState<Device[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchDevices = async () => {
      try {
        const fetchedDevices = await getDevices();
        setDevices(fetchedDevices);
      } catch (error) {
        console.error('Failed to fetch devices:', error);
      }
    };

    fetchDevices();
  }, []);

  return (
    <SidebarLayout>
      <h2 className="text-2xl font-bold mb-4">My Devices</h2>

      {devices.length === 0 ? (
        <p className="text-gray-500">No devices found.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {devices.map((device) => (
            <div
              key={device.id}
              className="border p-4 rounded shadow cursor-pointer hover:bg-gray-100 transition"
              onClick={() => navigate(`/devices/${device.id}`)}
            >
              <h3 className="font-semibold text-lg">{device.name}</h3>
              <p className="text-sm text-gray-600">Type: {device.type}</p>
            </div>
          ))}
        </div>
      )}

      <ChatBot devices={devices} />
    </SidebarLayout>
  );
}
