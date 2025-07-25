// src/pages/Devices.tsx
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getDevices } from '../services/deviceService';
import ChatBot from '../components/ChatBot/ChatBot';
import SidebarLayout from '../components/layouts/SidebarLayout';

type Device = {
  id: string;
  name: string;
};

export default function Devices() {
  const [devices, setDevices] = useState<Device[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchDevices = async () => {
      try {
        const data = await getDevices();
        setDevices(data);
      } catch (error) {
        console.log(error);
      }
    };

    fetchDevices();
  }, []);

  return (
    <SidebarLayout>
      <h2 className="text-2xl font-bold mb-4">My Devices</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {devices.map((device) => (
          <div
            key={device.id}
            className="border p-4 rounded shadow cursor-pointer"
            onClick={() => navigate(`/devices/${device.id}`)}
          >
            <h3 className="font-semibold">{device.name}</h3>
          </div>
        ))}
      </div>
      <ChatBot />
    </SidebarLayout>
  );
}
