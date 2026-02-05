import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { LayoutGrid, Zap, Database, Box, MessageSquare, Layers, Shield, Settings, LogOut } from 'lucide-react';

const Sidebar = () => {
  const location = useLocation();

  const menuItems = [
    { icon: LayoutGrid, label: 'Overview', path: '/' },
    { icon: Zap, label: 'AI Projects', path: '/projects' },
    { icon: Database, label: 'Data Connectors', path: '/data-connectors' },
    { icon: Box, label: 'Model Studio', path: '/model-studio' },
    { icon: MessageSquare, label: 'AI Chat', path: '/ai-chat' },
    { icon: Layers, label: 'Deployment', path: '/deployment' },
  ];

  const adminItems = [
    { icon: Shield, label: 'Governance', path: '/governance' },
    { icon: Settings, label: 'Settings', path: '/settings' },
  ];

  return (
    <div className="w-[180px] h-screen bg-[#fafafa] border-r border-gray-200 flex flex-col">
      {/* Logo */}
      <div className="p-4 border-b border-gray-200">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-black rounded flex items-center justify-center">
            <span className="text-white font-bold text-sm">D</span>
          </div>
          <div>
            <div className="text-sm font-semibold text-gray-900">Dev'2</div>
            <div className="text-[10px] text-gray-500 uppercase tracking-wide">Monks Enterprise</div>
          </div>
        </div>
      </div>

      {/* Main Menu */}
      <nav className="flex-1 py-4 overflow-y-auto">
        <div className="space-y-1 px-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                data-testid={`sidebar-${item.label.toLowerCase().replace(/\s+/g, '-')}`}
                className={`flex items-center gap-3 px-3 py-2 rounded-md text-sm transition-colors ${
                  isActive
                    ? 'bg-gray-100 text-gray-900 font-medium'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                }`}
              >
                <Icon size={16} />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </div>

        {/* Administration Section */}
        <div className="mt-6 px-2">
          <div className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider px-3 mb-2">
            Administration
          </div>
          <div className="space-y-1">
            {adminItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  data-testid={`sidebar-${item.label.toLowerCase()}`}
                  className={`flex items-center gap-3 px-3 py-2 rounded-md text-sm transition-colors ${
                    isActive
                      ? 'bg-gray-100 text-gray-900 font-medium'
                      : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                  }`}
                >
                  <Icon size={16} />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </nav>

      {/* User Profile */}
      <div className="border-t border-gray-200 p-4">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-8 h-8 bg-gray-900 rounded-full flex items-center justify-center">
            <span className="text-white text-xs font-semibold">UA</span>
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-sm font-medium text-gray-900 truncate">Utkarsh Arora</div>
            <div className="text-xs text-gray-500 truncate">aroraiu77@gmail.com</div>
          </div>
        </div>
        <button
          data-testid="sign-out-button"
          className="flex items-center gap-2 text-xs text-gray-600 hover:text-gray-900 transition-colors"
        >
          <LogOut size={14} />
          <span>Sign Out</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
