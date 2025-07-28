import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import Devices from './pages/Devices';
import DeviceDetail from './pages/DeviceDetail';
import Header from './components/Header/Header';
import { useAuth } from './context/AuthContext';
import CreateDevice from './pages/CreateDevice';
import CreateTelemetry from './pages/CreateTelemetry';

export default function AppRoutes() {
  const { token } = useAuth();
  return (
    <Router>
      {token && <Header />}
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/devices" element={<Devices />} />
        <Route path="/devices/:id" element={<DeviceDetail />} />
        <Route path="/create-device" element={<CreateDevice />} />
        <Route path="/create-telemetry/:id" element={<CreateTelemetry />} />
      </Routes>
    </Router>
  );
}
