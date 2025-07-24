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
} from 'recharts';

export default function DeviceDetail() {
  const { id } = useParams();
  const [data, setData] = useState<unknown[]>([]);

  useEffect(() => {
    if (!id) return;

    const getTelemetry = async () => {
      try {
        const result = await fetchTelemetryData(id);
        setData(result);
      } catch (error) {
        console.log(error);
      }
    };

    getTelemetry();
  }, [id]);

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4">Device Detail</h2>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <XAxis
            dataKey="timestamp"
            tickFormatter={(str) => new Date(str).toLocaleDateString()}
          />
          <YAxis />
          <Tooltip />
          <Line type="monotone" dataKey="energyWatts" stroke="#8884d8" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
