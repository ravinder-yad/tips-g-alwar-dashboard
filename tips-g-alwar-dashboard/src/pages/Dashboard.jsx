// src/pages/Dashboard.jsx
import React from 'react';
import { useNavigate } from 'react-router-dom';
import StatCard from '../components/StatCard';
import MiniCalendar from '../components/MiniCalendar';
import { FileText, Mail, Users, BookOpen, ClipboardCheck, ArrowRight } from 'lucide-react';

const Dashboard = () => {
  const navigate = useNavigate();

  const stats = [
    {
      icon: FileText,
      value: '28',
      label: 'Total Blogs',
      updateInfo: 'Updated At 15 May 2025',
      trend: 'up',
      onClick: () => navigate('/manage-blogs')
    },
    {
      icon: Mail,
      value: '4',
      label: 'Website Queries',
      updateInfo: 'Last query 12 May 2025',
      trend: 'up',
      onClick: () => navigate('/all-queries')
    },
    {
      icon: Users,
      value: '6',
      label: 'All Students',
      updateInfo: 'Last registered 23 May 2025',
      trend: 'up',
      onClick: () => navigate('/add-student')
    }
  ];

  const examItems = [
    { 
      icon: BookOpen, 
      text: 'Exam Registrations',
      description: 'Manage student exam registrations',
      onClick: () => navigate('/exam-registrations')
    },
    { 
      icon: ClipboardCheck, 
      text: 'Exam Results',
      description: 'View and manage exam results',
      onClick: () => navigate('/exam-results')
    }
  ];

  const quickActions = [
    {
      title: 'Upload Blog',
      description: 'Add new blog post',
      icon: FileText,
      color: 'bg-purple-500',
      onClick: () => navigate('/upload-blogs')
    },
    {
      title: 'Add Student',
      description: 'Register new student',
      icon: Users,
      color: 'bg-green-500',
      onClick: () => navigate('/add-student')
    },
    {
      title: 'View Queries',
      description: 'Check website queries',
      icon: Mail,
      color: 'bg-blue-500',
      onClick: () => navigate('/all-queries')
    }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold text-gray-900">Tipsgalwar Dashboard</h1>
          <p className="text-gray-600 mt-2">Welcome to your dashboard overview</p>
        </div>
        <div className="mt-4 lg:mt-0">
          <div className="text-sm text-gray-500 bg-purple-50 px-4 py-2 rounded-lg inline-block">
            Last updated: <span className="font-semibold text-purple-600">Today, 10:30 AM</span>
          </div>
        </div>
      </div>

      {/* Quick Actions - Mobile First */}
      <div className="lg:hidden">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 gap-3">
          {quickActions.map((action, index) => (
            <button
              key={index}
              onClick={action.onClick}
              className="bg-white rounded-xl shadow-lg p-4 text-left hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border border-gray-100"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className={`p-2 rounded-lg ${action.color} text-white mr-3`}>
                    <action.icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">{action.title}</h3>
                    <p className="text-sm text-gray-600">{action.description}</p>
                  </div>
                </div>
                <ArrowRight className="w-5 h-5 text-gray-400" />
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
        {stats.map((stat, index) => (
          <div 
            key={index} 
            onClick={stat.onClick}
            className="cursor-pointer transform hover:scale-105 transition-transform duration-200"
          >
            <StatCard {...stat} />
          </div>
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Quick Actions (Desktop) and Exam Section */}
        <div className="lg:col-span-1 space-y-6">
          {/* Quick Actions - Desktop */}
          <div className="hidden lg:block bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h2>
            <div className="space-y-3">
              {quickActions.map((action, index) => (
                <button
                  key={index}
                  onClick={action.onClick}
                  className="w-full flex items-center justify-between p-3 rounded-lg border border-gray-200 hover:border-purple-300 hover:bg-purple-50 transition-all duration-200 group"
                >
                  <div className="flex items-center">
                    <div className={`p-2 rounded-lg ${action.color} text-white mr-3 group-hover:scale-110 transition-transform`}>
                      <action.icon className="w-4 h-4" />
                    </div>
                    <div className="text-left">
                      <h3 className="font-medium text-gray-900 group-hover:text-purple-600">{action.title}</h3>
                      <p className="text-sm text-gray-500">{action.description}</p>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-purple-600 group-hover:translate-x-1 transition-transform" />
                </button>
              ))}
            </div>
          </div>

          {/* Exam Section */}
          <div className="bg-white rounded-xl shadow-lg p-4 lg:p-6">
            <div className="flex items-center justify-between mb-4">
              <h5 className="text-lg font-semibold text-gray-900">Exam Management</h5>
              <BookOpen className="w-5 h-5 text-purple-600" />
            </div>
            <div className="space-y-3">
              {examItems.map((item, index) => (
                <button
                  key={index}
                  onClick={item.onClick}
                  className="w-full flex items-center justify-between p-3 border border-gray-200 rounded-lg hover:border-purple-300 hover:bg-purple-50 transition-all duration-200 group"
                >
                  <div className="flex items-center">
                    <div className="p-2 rounded-lg bg-purple-100 text-purple-600 mr-3 group-hover:bg-purple-600 group-hover:text-white transition-colors">
                      <item.icon className="w-4 h-4" />
                    </div>
                    <div className="text-left">
                      <span className="font-medium text-gray-900 group-hover:text-purple-600 block">
                        {item.text}
                      </span>
                      <span className="text-sm text-gray-500 block">
                        {item.description}
                      </span>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-purple-600 group-hover:translate-x-1 transition-transform" />
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column - Calendar */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-xl shadow-lg p-4 lg:p-6">
            <div className="flex items-center justify-between mb-4">
              <h5 className="text-lg font-semibold text-gray-900">Academic Calendar</h5>
              <div className="text-sm text-purple-600 bg-purple-50 px-3 py-1 rounded-full">
                May 2025
              </div>
            </div>
            <MiniCalendar />
            
            {/* Upcoming Events */}
            <div className="mt-6 pt-6 border-t border-gray-200">
              <h6 className="font-semibold text-gray-900 mb-3">Upcoming Events</h6>
              <div className="space-y-2">
                <div className="flex items-center justify-between p-2 rounded-lg bg-red-50 border border-red-200">
                  <div className="flex items-center">
                    <div className="w-2 h-2 bg-red-500 rounded-full mr-3"></div>
                    <span className="text-sm font-medium text-gray-900">Final Exams</span>
                  </div>
                  <span className="text-xs text-red-600 font-medium">May 27</span>
                </div>
                <div className="flex items-center justify-between p-2 rounded-lg bg-blue-50 border border-blue-200">
                  <div className="flex items-center">
                    <div className="w-2 h-2 bg-blue-500 rounded-full mr-3"></div>
                    <span className="text-sm font-medium text-gray-900">Result Declaration</span>
                  </div>
                  <span className="text-xs text-blue-600 font-medium">May 30</span>
                </div>
              </div>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="bg-white rounded-xl shadow-lg p-4 lg:p-6 mt-6">
            <h5 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h5>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <Users className="w-4 h-4 text-green-600" />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-gray-900">
                    <span className="font-semibold">Rahul Mehra</span> registered for Science course
                  </p>
                  <p className="text-xs text-gray-500 mt-1">2 hours ago</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <FileText className="w-4 h-4 text-blue-600" />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-gray-900">
                    New blog post <span className="font-semibold">"Web Development Basics"</span> published
                  </p>
                  <p className="text-xs text-gray-500 mt-1">5 hours ago</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <Mail className="w-4 h-4 text-purple-600" />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-gray-900">
                    New query from <span className="font-semibold">Priya Sharma</span>
                  </p>
                  <p className="text-xs text-gray-500 mt-1">Yesterday</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Bottom Navigation */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-3 z-50">
        <div className="grid grid-cols-4 gap-2">
          <button
            onClick={() => navigate('/')}
            className="flex flex-col items-center p-2 rounded-lg bg-purple-600 text-white"
          >
            <FileText className="w-5 h-5" />
            <span className="text-xs mt-1">Dashboard</span>
          </button>
          <button
            onClick={() => navigate('/exam-registrations')}
            className="flex flex-col items-center p-2 rounded-lg text-gray-600 hover:bg-gray-100"
          >
            <BookOpen className="w-5 h-5" />
            <span className="text-xs mt-1">Exams</span>
          </button>
          <button
            onClick={() => navigate('/add-student')}
            className="flex flex-col items-center p-2 rounded-lg text-gray-600 hover:bg-gray-100"
          >
            <Users className="w-5 h-5" />
            <span className="text-xs mt-1">Students</span>
          </button>
          <button
            onClick={() => navigate('/upload-blogs')}
            className="flex flex-col items-center p-2 rounded-lg text-gray-600 hover:bg-gray-100"
          >
            <FileText className="w-5 h-5" />
            <span className="text-xs mt-1">Blogs</span>
          </button>
        </div>
      </div>

      {/* Add padding for mobile bottom nav */}
      <div className="lg:hidden pb-20"></div>

      {/* Footer */}
      <div className="text-center py-6 text-gray-600 border-t">
        © 2025 Tipsgalwar. All rights reserved. <span className="text-purple-600">UID: TGW-2025-XYZ123</span>
      </div>
    </div>
  );
};

export default Dashboard;