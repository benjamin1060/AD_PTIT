import React, { useState } from 'react';
import { Coffee, ChevronDown } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const menuItems = [
  { 
    path: '/fb', 
    icon: Coffee, 
    label: 'Quản lý F&B',
    submenu: [
      { path: '/fb/products', label: 'Sản phẩm' },
      { path: '/fb/combos', label: 'Combo' },
      { path: '/fb/inventory', label: 'Quản lý Nhập kho' },
    ]
  },
];

const Sidebar: React.FC = () => {
  const location = useLocation();
  const [expandedMenu, setExpandedMenu] = useState<string | null>('/fb');

  const toggleSubmenu = (path: string) => {
    setExpandedMenu(expandedMenu === path ? null : path);
  };

  return (
    <div className="w-64 bg-sidebar-darker h-screen fixed left-0 top-0 text-white">
      <div className="p-6">
        <h1 className="text-2xl font-bold text-primary-400">Cinema Manager</h1>
        <p className="text-xs text-gray-400 mt-1">F&B Management System</p>
      </div>
      
      <nav className="mt-6">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname.startsWith(item.path);
          const hasSubmenu = item.submenu && item.submenu.length > 0;
          const isExpanded = expandedMenu === item.path;
          
          return (
            <div key={item.path}>
              {hasSubmenu ? (
                <>
                  <button
                    onClick={() => toggleSubmenu(item.path)}
                    className={`flex items-center justify-between w-full px-6 py-4 text-base font-medium transition-colors ${
                      isActive
                        ? 'bg-primary-600 text-white border-r-4 border-primary-400'
                        : 'text-gray-300 hover:bg-sidebar-dark hover:text-white'
                    }`}
                  >
                    <div className="flex items-center">
                      <Icon className="w-6 h-6 mr-3" />
                      {item.label}
                    </div>
                    <ChevronDown className={`w-5 h-5 transition-transform ${isExpanded ? 'rotate-180' : ''}`} />
                  </button>
                  {isExpanded && (
                    <div className="bg-sidebar-dark">
                      {item.submenu!.map((subItem) => {
                        const isSubActive = location.pathname === subItem.path;
                        return (
                          <Link
                            key={subItem.path}
                            to={subItem.path}
                            className={`flex items-center px-12 py-3 text-sm font-medium transition-colors ${
                              isSubActive
                                ? 'text-primary-400 font-semibold bg-sidebar-darker'
                                : 'text-gray-400 hover:text-white hover:bg-sidebar-darker'
                            }`}
                          >
                            {subItem.label}
                          </Link>
                        );
                      })}
                    </div>
                  )}
                </>
              ) : (
                <Link
                  to={item.path}
                  className={`flex items-center px-6 py-3 text-sm transition-colors ${
                    isActive
                      ? 'bg-primary-600 text-white border-r-4 border-primary-400'
                      : 'text-gray-300 hover:bg-sidebar-dark hover:text-white'
                  }`}
                >
                  <Icon className="w-5 h-5 mr-3" />
                  {item.label}
                </Link>
              )}
            </div>
          );
        })}
      </nav>
    </div>
  );
};

export default Sidebar;
