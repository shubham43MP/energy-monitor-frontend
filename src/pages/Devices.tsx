import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getDevices } from '../services/deviceService';
import ChatBot from '../components/ChatBot/ChatBot';
import SidebarLayout from '../components/layouts/SidebarLayout';

type Device = {
  id: string;
  name: string;
  type: string;
};

export default function Devices() {
  const [devices, setDevices] = useState<Device[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchDevices = async () => {
      try {
        const response = await getDevices();
        // const response = {
        //   devices: [
        //     { id: '1', name: 'Smart AC', type: 'AC' },
        //     { id: '2', name: 'Smart TV', type: 'TV' },
        //     { id: '3', name: 'Smart Light', type: 'Light' },
        //     { id: '4', name: 'Smart Fridge', type: 'Refrigerator' },
        //     { id: '5', name: 'Smart Speaker', type: 'Speaker' },
        //     { id: '6', name: 'Smart Fan', type: 'Fan' },
        //     { id: '7', name: 'Smart Lock', type: 'Lock' },
        //     { id: '8', name: 'Smart Oven', type: 'Oven' },
        //   ],
        // };
        setDevices(response.devices);
      } catch (error) {
        console.error('Failed to fetch devices:', error);
      }
    };

    fetchDevices();
  }, []);

  return (
    <SidebarLayout>
      <h2 className="text-2xl font-bold mb-4">My Devices</h2>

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

      <ChatBot />
    </SidebarLayout>
  );
}
