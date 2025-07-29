import { useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { fetchTelemetryData } from '../services/deviceService';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from 'recharts';
import { ChatBot, SidebarLayout } from '../components';

type TelemetryEntry = {
  id: number;
  timestamp: string;
  energyWatts: number;
  deviceId: number;
  createdAt: string;
};

export default function DeviceDetail() {
  const { id } = useParams<{ id: string }>();
  const [data, setData] = useState<TelemetryEntry[]>([]);
  const [days, setDays] = useState<number>(7);

  useEffect(() => {
    if (!id) return;

    const fetchTelemetry = async () => {
      try {
        const telemetryResponse = await fetchTelemetryData(id, days);
        setData(telemetryResponse.telemetry);
      } catch (error) {
        console.error(error);
      }
    };

    fetchTelemetry();
  }, [id, days]);

  return (
    <SidebarLayout>
      <div className="p-6 max-w-5xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-semibold text-gray-800">
            Device Detail
          </h2>
          <div className="flex items-center space-x-2">
            <label className="text-sm font-medium text-gray-700">
              Select Days:
            </label>
            <select
              className="border border-gray-300 rounded px-2 py-1 text-sm"
              value={days}
              onChange={(e) => setDays(Number(e.target.value))}
            >
              <option value={1}>1 Day</option>
              <option value={7}>7 Days</option>
              <option value={30}>30 Days</option>
            </select>
          </div>
        </div>

        <div className="bg-white shadow rounded-lg p-4 border">
          {data.length === 0 ? (
            <p className="text-gray-500 text-center">
              No telemetry data available.
            </p>
          ) : (
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={data}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis
                  dataKey="timestamp"
                  tickFormatter={(str) =>
                    new Date(str).toLocaleDateString(undefined, {
                      month: 'short',
                      day: 'numeric',
                    })
                  }
                  stroke="#666"
                />
                <YAxis stroke="#666" />
                <Tooltip
                  labelFormatter={(label) => new Date(label).toLocaleString()}
                />
                <Line
                  type="monotone"
                  dataKey="energyWatts"
                  stroke="#4f46e5"
                  strokeWidth={2}
                  dot={{ r: 3 }}
                  activeDot={{ r: 5 }}
                />
              </LineChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>
      <ChatBot devices={data} />
    </SidebarLayout>
  );
}
