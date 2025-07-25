import { useState } from 'react';
import Sidebar from '../Sidebar/Sidebar';

type Props = {
  children: React.ReactNode;
};

export default function SidebarLayout({ children }: Props) {
  const [collapsed, setCollapsed] = useState(false);

  const toggleSidebar = () => setCollapsed((prev) => !prev);

  return (
    <div className="flex">
      <Sidebar collapsed={collapsed} toggleSidebar={toggleSidebar} />
      <div
        className={`transition-all duration-300 ease-in-out ${
          collapsed ? 'ml-16' : 'ml-64'
        } p-4 w-full`}
      >
        {children}
      </div>
    </div>
  );
}
