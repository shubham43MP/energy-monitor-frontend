import { Link } from 'react-router-dom';
import { FaAngleDoubleLeft, FaAngleDoubleRight } from 'react-icons/fa';

type SidebarProps = {
  collapsed: boolean;
  toggleSidebar: () => void;
};

export default function Sidebar({ collapsed, toggleSidebar }: SidebarProps) {
  return (
    <div
      className={`bg-gray-100 h-screen p-4 fixed top-14 transition-all duration-300 ease-in-out ${
        collapsed ? 'w-16' : 'w-64'
      }`}
    >
      <div className="flex justify-between items-center mb-6">
        {!collapsed && <h2 className="text-xl font-bold">My Device</h2>}
        <button onClick={toggleSidebar} className="text-gray-700">
          {collapsed ? <FaAngleDoubleRight /> : <FaAngleDoubleLeft />}
        </button>
      </div>

      {!collapsed && (
        <ul className="space-y-4">
          <li>
            <Link to="/devices" className="hover:underline">
              Dashboard
            </Link>
          </li>
          <li>
            <Link to="/create-device" className="hover:underline">
              Create Device
            </Link>
          </li>
          <li>
            <Link to="/create-telemetry" className="hover:underline">
              Create telemetry
            </Link>
          </li>
        </ul>
      )}
    </div>
  );
}
