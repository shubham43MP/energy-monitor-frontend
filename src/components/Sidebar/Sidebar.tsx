import { Link, useLocation } from 'react-router-dom';
import {
  FaAngleDoubleLeft,
  FaAngleDoubleRight,
  FaTachometerAlt,
  FaPlusCircle,
  FaDatabase,
} from 'react-icons/fa';
import { MdElectricBolt } from 'react-icons/md';

type SidebarProps = {
  collapsed: boolean;
  toggleSidebar: () => void;
};

export default function Sidebar({ collapsed, toggleSidebar }: SidebarProps) {
  const location = useLocation();
  const deviceIdMatch = location.pathname.match(
    /^\/(?:devices|create-telemetry)\/(\d+)$/
  );
  const deviceId = deviceIdMatch ? deviceIdMatch[1] : null;
  const navItems = [
    { label: 'Dashboard', to: '/devices', icon: <FaTachometerAlt /> },
    { label: 'Create Device', to: '/create-device', icon: <FaPlusCircle /> },
    ...(deviceId
      ? [
          {
            label: 'Create Telemetry',
            to: `/create-telemetry/${deviceId}`,
            icon: <FaDatabase />,
          },
        ]
      : []),
  ];
  return (
    <aside
      className={`bg-slate-800 text-white fixed top-14 h-screen p-4 transition-all duration-300 ease-in-out ${
        collapsed ? 'w-16' : 'w-64'
      }`}
    >
      <div className="flex justify-between items-center mb-6">
        {!collapsed && (
          <h2 className="text-xl font-bold flex items-center gap-2">
            <MdElectricBolt className="text-yellow-400" />
            Energy Monitor
          </h2>
        )}
        <button
          onClick={toggleSidebar}
          className="text-gray-300 focus:outline-none"
          aria-label="Toggle Sidebar"
        >
          {collapsed ? <FaAngleDoubleRight /> : <FaAngleDoubleLeft />}
        </button>
      </div>

      <nav>
        <ul className="space-y-4">
          {navItems.map((item) => {
            const isActive = location.pathname === item.to;

            return (
              <li key={item.to}>
                <Link
                  to={item.to}
                  className={`flex items-center gap-3 p-2 rounded-md transition-colors ${
                    collapsed ? 'justify-center' : ''
                  } ${isActive ? 'bg-slate-700' : 'hover:bg-slate-700'}`}
                >
                  <span className="text-lg">{item.icon}</span>
                  {!collapsed && <span>{item.label}</span>}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </aside>
  );
}
