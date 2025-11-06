// src/components/Sidebar.jsx
import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import logo from '../assets/flat-design-letter-t-logo-template_23-2149355278-removebg-preview.webp'
import { 
  LayoutDashboard, 
  FileText, 
  Upload, 
  Settings, 
  Mail, 
  List, 
  BookOpen, 
  GraduationCap, 
  ClipboardCheck, 
  UserPlus,
  ChevronDown,
  X
} from 'lucide-react';

const Sidebar = ({ onClose }) => {
  const location = useLocation();
  const [openSections, setOpenSections] = useState({
    blogs: location.pathname.includes('/upload-blogs') || location.pathname.includes('/manage-blogs'),
    query: location.pathname.includes('/all-queries'),
    exam: location.pathname.includes('/exam-')
  });

  const toggleSection = (section) => {
    setOpenSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  const isActive = (path) => location.pathname === path;

  const NavItem = ({ to, icon: Icon, children, active }) => (
    <Link
      to={to}
      className={`flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-colors ${
        active
          ? 'bg-gradient-to-r from-purple-600 to-indigo-500 text-white shadow-lg'
          : 'text-gray-700 hover:bg-gray-100 hover:text-purple-600'
      }`}
      onClick={onClose}
    >
      <Icon className="w-5 h-5 mr-3" />
      {children}
    </Link>
  );

  const NavSection = ({ title, children }) => (
    <div className="mb-6">
      <div className="px-4 mb-2">
        <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
          {title}
        </h3>
      </div>
      {children}
    </div>
  );

  return (
    <div className="w-64 bg-white shadow-xl h-full flex flex-col">
      {/* Logo */}
      <div className="p-6 border-b border-gray-200 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <img 
            src={logo}
            alt="Tipsgalwar Logo" 
            className="w-10 h-10"
          />
          <span className="text-xl font-bold text-purple-600">tipsgalwar</span>
        </div>
        <button 
          onClick={onClose}
          className="lg:hidden p-1 rounded-lg hover:bg-gray-100"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
        <NavSection title="HOMEPAGE">
          <NavItem to="/" icon={LayoutDashboard} active={isActive('/')}>
            Dashboard
          </NavItem>
          
          {/* Blogs Dropdown */}
          <div className="space-y-1">
            <button
              onClick={() => toggleSection('blogs')}
              className="flex items-center justify-between w-full px-4 py-3 text-sm font-medium text-gray-700 rounded-lg hover:bg-gray-100 hover:text-purple-600 transition-colors"
            >
              <div className="flex items-center">
                <FileText className="w-5 h-5 mr-3" />
                Blogs
              </div>
              <ChevronDown 
                className={`w-4 h-4 transition-transform ${openSections.blogs ? 'rotate-0' : '-rotate-90'}`}
              />
            </button>
            
            {openSections.blogs && (
              <div className="ml-8 space-y-1">
                <NavItem 
                  to="/upload-blogs" 
                  icon={Upload} 
                  active={isActive('/upload-blogs')}
                >
                  Upload Blogs
                </NavItem>
                <NavItem 
                  to="/manage-blogs" 
                  icon={Settings} 
                  active={isActive('/manage-blogs')}
                >
                  Manage Blogs
                </NavItem>
              </div>
            )}
          </div>

          {/* Website Query Dropdown */}
          <div className="space-y-1">
            <button
              onClick={() => toggleSection('query')}
              className="flex items-center justify-between w-full px-4 py-3 text-sm font-medium text-gray-700 rounded-lg hover:bg-gray-100 hover:text-purple-600 transition-colors"
            >
              <div className="flex items-center">
                <Mail className="w-5 h-5 mr-3" />
                Website Query
              </div>
              <ChevronDown 
                className={`w-4 h-4 transition-transform ${openSections.query ? 'rotate-0' : '-rotate-90'}`}
              />
            </button>
            
            {openSections.query && (
              <div className="ml-8 space-y-1">
                <NavItem 
                  to="/all-queries" 
                  icon={List} 
                  active={isActive('/all-queries')}
                >
                  All Queries
                </NavItem>
              </div>
            )}
          </div>
        </NavSection>

        <NavSection title="EXAM">
          <div className="space-y-1">
            <button
              onClick={() => toggleSection('exam')}
              className="flex items-center justify-between w-full px-4 py-3 text-sm font-medium text-gray-700 rounded-lg hover:bg-gray-100 hover:text-purple-600 transition-colors"
            >
              <div className="flex items-center">
                <BookOpen className="w-5 h-5 mr-3" />
                Exam
              </div>
              <ChevronDown 
                className={`w-4 h-4 transition-transform ${openSections.exam ? 'rotate-0' : '-rotate-90'}`}
              />
            </button>
            
            {openSections.exam && (
              <div className="ml-8 space-y-1">
                <NavItem 
                  to="/exam-registrations" 
                  icon={GraduationCap} 
                  active={isActive('/exam-registrations')}
                >
                  Exam Registrations
                </NavItem>
                <NavItem 
                  to="/exam-results" 
                  icon={ClipboardCheck} 
                  active={isActive('/exam-results')}
                >
                  Exam Results
                </NavItem>
              </div>
            )}
          </div>
        </NavSection>

        <NavSection title="Add New">
          <NavItem 
            to="/add-student" 
            icon={UserPlus} 
            active={isActive('/add-student')}
          >
            Add Student
          </NavItem>
        </NavSection>
      </nav>
    </div>
  );
};

export default Sidebar;