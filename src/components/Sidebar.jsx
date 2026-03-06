import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  LayoutDashboard,
  BookOpen,
  Users,
  Settings,
  FileText,
  HelpCircle,
  LogOut,
  GraduationCap,
  Video,
  Calendar,
  TrendingUp,
  X
} from 'lucide-react';

const Sidebar = ({ user, onLogout, isOpen, onToggle }) => {
  const location = useLocation();

  const isActiveLink = (path) => location.pathname === path;

  const studentMenuItems = [
    {
      path: '/dashboard',
      label: 'Dashboard',
      icon: LayoutDashboard,
    },
    {
      path: '/courses',
      label: 'My Courses',
      icon: BookOpen,
    },
    {
      path: '/schedule',
      label: 'Schedule',
      icon: Calendar,
    },
    {
      path: '/progress',
      label: 'Progress',
      icon: TrendingUp,
    },
    {
      path: '/settings',
      label: 'Settings',
      icon: Settings,
    },
  ];

  const adminMenuItems = [
    {
      path: '/admin/dashboard',
      label: 'Dashboard',
      icon: LayoutDashboard,
    },
    {
      path: '/admin/courses',
      label: 'Manage Courses',
      icon: BookOpen,
    },
    {
      path: '/admin/students',
      label: 'Manage Students',
      icon: Users,
    },
    {
      path: '/admin/add-course',
      label: 'Add Course',
      icon: GraduationCap,
    },
    {
      path: '/admin/videos',
      label: 'Video Upload',
      icon: Video,
    },
    {
      path: '/admin/reports',
      label: 'Reports',
      icon: FileText,
    },
    {
      path: '/admin/settings',
      label: 'Settings',
      icon: Settings,
    },
  ];

  const menuItems = user?.role === 'admin' ? adminMenuItems : studentMenuItems;

  return (
    <>
      {/* Overlay to close sidebar on click outside */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 transition-opacity duration-300"
          onClick={() => onToggle && onToggle()}
        />
      )}

      <aside
        className={`fixed right-0 top-0 h-full w-64 bg-gray-950 shadow-xl border-l border-gray-800 z-50 transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}
      >
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="p-6 border-b border-gray-800 flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                <span className="text-white font-semibold">
                  {user?.name?.charAt(0).toUpperCase() || 'U'}
                </span>
              </div>
              <div>
                <h3 className="font-semibold text-white">{user?.name || 'User'}</h3>
                <p className="text-xs text-gray-400 capitalize">
                  {user?.role || 'Student'}
                </p>
              </div>
            </div>

            <button
              onClick={() => onToggle && onToggle()}
              className="p-2 text-gray-400 hover:text-white rounded-lg hover:bg-gray-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
            {menuItems.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-all relative ${isActiveLink(item.path)
                    ? 'bg-blue-600/20 text-blue-400 shadow-sm'
                    : 'text-gray-400 hover:bg-gray-900 hover:text-white'
                    }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="font-medium">{item.label}</span>
                  {isActiveLink(item.path) && (
                    <motion.div
                      layoutId="sidebar-indicator"
                      className="absolute left-0 w-1 h-8 bg-blue-500 rounded-r-full"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Footer */}
          <div className="p-4 border-t border-gray-800 space-y-2">
            <Link
              to="/help"
              className="flex items-center space-x-3 px-4 py-3 rounded-lg text-gray-400 hover:bg-gray-900 hover:text-white transition-all"
            >
              <HelpCircle className="w-5 h-5" />
              <span className="font-medium">Help & Support</span>
            </Link>

            <button
              onClick={onLogout}
              className="flex items-center space-x-3 w-full px-4 py-3 rounded-lg text-red-500 hover:bg-red-500/10 transition-all"
            >
              <LogOut className="w-5 h-5" />
              <span className="font-medium">Logout</span>
            </button>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
