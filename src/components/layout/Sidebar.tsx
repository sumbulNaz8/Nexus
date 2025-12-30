import React from 'react';
import { Home, Calendar, Video, FileText, DollarSign, User, Shield, Settings, Menu, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

interface SidebarProps {
  isOpen: boolean;
  toggleSidebar: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ isOpen, toggleSidebar }) => {
  const location = useLocation();

  const navItems = [
    {
      name: 'Dashboard',
      icon: Home,
      path: '/dashboard/entrepreneur' // Default to entrepreneur dashboard
    },
    {
      name: 'Calendar',
      icon: Calendar,
      path: '/calendar' // Separate calendar route
    },
    {
      name: 'Video Call',
      icon: Video,
      path: '/video-call'
    },
    {
      name: 'Document Chamber',
      icon: FileText,
      path: '/documents/chamber'
    },
    {
      name: 'Payments',
      icon: DollarSign,
      path: '/payment'
    },
    {
      name: 'Profile',
      icon: User,
      path: '/profile/entrepreneur/1' // Example profile path
    },
    {
      name: 'Security',
      icon: Shield,
      path: '/profile/entrepreneur/1' // Security settings are in profile
    },
    {
      name: 'Settings',
      icon: Settings,
      path: '/settings'
    }
  ];

  const isActive = (path: string) => {
    return location.pathname.includes(path);
  };

  return (
    <>
      {/* Mobile sidebar overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black bg-opacity-30 lg:hidden"
          onClick={toggleSidebar}
        ></div>
      )}

      {/* Sidebar */}
      <div
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-white shadow-lg border-r border-gray-200 transform transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between p-5 border-b border-gray-200">
          <div className="flex items-center">
            <div className="w-10 h-10 bg-gradient-to-r from-amber-500 to-amber-600 rounded-xl flex items-center justify-center shadow-sm">
              <span className="text-green-900 font-bold text-lg">BN</span>
            </div>
            <span className="ml-3 text-xl font-bold text-[#2F8F6B]">Nexus</span>
          </div>
          <button
            className="lg:hidden p-1 rounded-md text-[#2F8F6B] hover:text-[#D4AF37] hover:bg-amber-50/50 focus:outline-none focus:ring-2 focus:ring-amber-500"
            onClick={toggleSidebar}
          >
            <X size={24} />
          </button>
        </div>

        <nav className="mt-6 px-3">
          <div className="space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.name}
                  to={item.path}
                  className={`flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-all duration-200 ${
                    isActive(item.path)
                      ? 'bg-amber-100 text-[#2F8F6B] border-r-2 border-[#D4AF37]'
                      : 'text-[#2E2E2E] hover:bg-amber-50/50 hover:text-[#D4AF37]'
                  }`}
                  onClick={() => window.innerWidth < 1024 && toggleSidebar()}
                >
                  <Icon
                    className={`mr-3 h-5 w-5 ${
                      isActive(item.path) ? 'text-[#2F8F6B]' : 'text-[#5A5A5A]'
                    }`}
                    aria-hidden="true"
                  />
                  {item.name}
                </Link>
              );
            })}
          </div>
        </nav>
      </div>
    </>
  );
};