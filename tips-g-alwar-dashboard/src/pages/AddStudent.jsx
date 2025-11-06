import React, { useState, useEffect } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';

const AddStudent = () => {
  const [students, setStudents] = useLocalStorage('students', []);
  const [editingId, setEditingId] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredStudents, setFilteredStudents] = useState([]);
  const [sortConfig, setSortConfig] = useState({ key: '', direction: '' });
  const [activeTab, setActiveTab] = useState('form'); // 'form' or 'list'

  // Initialize with sample data if empty
  useEffect(() => {
    if (students.length === 0) {
      const sampleStudents = [
        {
          id: 1,
          name: 'Ravinder Yadav',
          mobile: '9876543210',
          email: 'ravinder.yadav@example.com',
          course: 'Math',
          registrationDate: '2025-05-25',
          timestamp: 'May 25, 2025 10:00 AM'
        },
        {
          id: 2,
          name: 'Rishabh Jain',
          mobile: '9123456789',
          email: 'rishabh.jain@example.com',
          course: 'Science',
          registrationDate: '2025-05-24',
          timestamp: 'May 24, 2025 02:30 PM'
        },
        {
          id: 3,
          name: 'Himesh Kumar',
          mobile: '9234567890',
          email: 'himesh.k@example.com',
          course: 'English',
          registrationDate: '2025-05-23',
          timestamp: 'May 23, 2025 09:15 AM'
        },
        {
          id: 4,
          name: 'Mayanth Singh',
          mobile: '9345678901',
          email: 'mayanth.s@example.com',
          course: 'History',
          registrationDate: '2025-05-22',
          timestamp: 'May 22, 2025 04:45 PM'
        },
        {
          id: 5,
          name: 'Neha Sharma',
          mobile: '9456789012',
          email: 'neha.sharma@example.com',
          course: 'Math',
          registrationDate: '2025-05-21',
          timestamp: 'May 21, 2025 11:20 AM'
        },
        {
          id: 6,
          name: 'Akash Verma',
          mobile: '9567890123',
          email: 'akash.verma@example.com',
          course: 'Science',
          registrationDate: '2025-05-20',
          timestamp: 'May 20, 2025 03:10 PM'
        },
        {
          id: 7,
          name: 'Pooja Singh',
          mobile: '9678901234',
          email: 'pooja.singh@example.com',
          course: 'English',
          registrationDate: '2025-05-19',
          timestamp: 'May 19, 2025 08:50 AM'
        },
        {
          id: 8,
          name: 'Vikram Rathore',
          mobile: '9789012345',
          email: 'vikram.rathore@example.com',
          course: 'History',
          registrationDate: '2025-05-18',
          timestamp: 'May 18, 2025 01:25 PM'
        },
        {
          id: 9,
          name: 'Anjali Gupta',
          mobile: '9890123456',
          email: 'anjali.gupta@example.com',
          course: 'Math',
          registrationDate: '2025-05-17',
          timestamp: 'May 17, 2025 06:30 PM'
        },
        {
          id: 10,
          name: 'Rahul Mehra',
          mobile: '9901234567',
          email: 'rahul.mehra@example.com',
          course: 'Science',
          registrationDate: '2025-05-16',
          timestamp: 'May 16, 2025 10:40 AM'
        }
      ];
      setStudents(sampleStudents);
    }
  }, [students.length, setStudents]);

  useEffect(() => {
    filterStudents();
  }, [students, searchQuery, sortConfig]);

  const filterStudents = () => {
    let filtered = students;

    // Apply search filter
    if (searchQuery) {
      filtered = students.filter(student =>
        student.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        student.course.toLowerCase().includes(searchQuery.toLowerCase()) ||
        student.mobile.includes(searchQuery) ||
        student.email.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Apply sorting
    if (sortConfig.key) {
      filtered = [...filtered].sort((a, b) => {
        if (a[sortConfig.key] < b[sortConfig.key]) {
          return sortConfig.direction === 'ascending' ? -1 : 1;
        }
        if (a[sortConfig.key] > b[sortConfig.key]) {
          return sortConfig.direction === 'ascending' ? 1 : -1;
        }
        return 0;
      });
    }

    setFilteredStudents(filtered);
  };

  const requestSort = (key) => {
    let direction = 'ascending';
    if (sortConfig.key === key && sortConfig.direction === 'ascending') {
      direction = 'descending';
    }
    setSortConfig({ key, direction });
  };

  const getSortIcon = (key) => {
    if (sortConfig.key !== key) return '↕️';
    return sortConfig.direction === 'ascending' ? '↑' : '↓';
  };

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const validateStudent = (data) => {
    if (!data.name.trim()) {
      alert('Please enter student name');
      return false;
    }
    if (!data.mobile.trim() || data.mobile.length !== 10 || !/^\d+$/.test(data.mobile)) {
      alert('Please enter valid 10-digit mobile number');
      return false;
    }
    if (!data.email.trim() || !data.email.includes('@')) {
      alert('Please enter valid email address');
      return false;
    }
    if (!data.course) {
      alert('Please select course');
      return false;
    }
    return true;
  };

  const [formData, setFormData] = useState({
    name: '',
    mobile: '',
    email: '',
    course: ''
  });

  const registerStudent = () => {
    if (!validateStudent(formData)) return;

    const studentData = {
      id: editingId || Date.now(),
      name: formData.name.trim(),
      mobile: formData.mobile.trim(),
      email: formData.email.trim(),
      course: formData.course,
      registrationDate: new Date().toISOString().split('T')[0],
      timestamp: new Date().toLocaleString('en-US', { 
        month: 'short', 
        day: '2-digit', 
        year: 'numeric', 
        hour: '2-digit', 
        minute: '2-digit', 
        hour12: true 
      })
    };

    if (editingId) {
      setStudents(students.map(s => s.id === editingId ? studentData : s));
      setEditingId(null);
      alert('Student updated successfully!');
    } else {
      setStudents([studentData, ...students]);
      alert('Student registered successfully!');
    }

    clearForm();
    setActiveTab('list');
  };

  const editStudent = (id) => {
    const student = students.find(s => s.id === id);
    setFormData({
      name: student.name,
      mobile: student.mobile,
      email: student.email,
      course: student.course
    });
    setEditingId(id);
    setActiveTab('form');
  };

  const deleteStudent = (id) => {
    if (confirm('Are you sure you want to delete this student?')) {
      setStudents(students.filter(s => s.id !== id));
      alert('Student deleted successfully!');
    }
  };

  const clearForm = () => {
    setFormData({
      name: '',
      mobile: '',
      email: '',
      course: ''
    });
    setEditingId(null);
  };

  const getCourseColor = (course) => {
    const colors = {
      'Math': 'bg-blue-100 text-blue-800',
      'Science': 'bg-green-100 text-green-800',
      'English': 'bg-purple-100 text-purple-800',
      'History': 'bg-orange-100 text-orange-800'
    };
    return colors[course] || 'bg-gray-100 text-gray-800';
  };

  // Calculate statistics
  const stats = {
    total: students.length,
    math: students.filter(s => s.course === 'Math').length,
    science: students.filter(s => s.course === 'Science').length,
    english: students.filter(s => s.course === 'English').length,
    history: students.filter(s => s.course === 'History').length
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
        <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-4 lg:mb-0">Add Student</h1>
        <div className="text-sm text-gray-500 bg-purple-50 px-3 py-2 rounded-lg">
          Total Students: <span className="font-bold text-purple-600">{students.length}</span>
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        <div className="bg-white rounded-lg shadow p-4 text-center">
          <div className="text-2xl font-bold text-purple-600">{stats.total}</div>
          <div className="text-sm text-gray-500">Total</div>
        </div>
        <div className="bg-white rounded-lg shadow p-4 text-center">
          <div className="text-2xl font-bold text-blue-600">{stats.math}</div>
          <div className="text-sm text-gray-500">Math</div>
        </div>
        <div className="bg-white rounded-lg shadow p-4 text-center">
          <div className="text-2xl font-bold text-green-600">{stats.science}</div>
          <div className="text-sm text-gray-500">Science</div>
        </div>
        <div className="bg-white rounded-lg shadow p-4 text-center">
          <div className="text-2xl font-bold text-purple-600">{stats.english}</div>
          <div className="text-sm text-gray-500">English</div>
        </div>
        <div className="bg-white rounded-lg shadow p-4 text-center">
          <div className="text-2xl font-bold text-orange-600">{stats.history}</div>
          <div className="text-sm text-gray-500">History</div>
        </div>
      </div>

      {/* Mobile Tabs */}
      <div className="lg:hidden bg-white rounded-xl shadow-lg p-2">
        <div className="flex space-x-1">
          <button
            onClick={() => setActiveTab('form')}
            className={`flex-1 px-4 py-2 rounded-lg font-medium transition-colors ${
              activeTab === 'form'
                ? 'bg-purple-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            {editingId ? 'Edit Student' : 'Add Student'}
          </button>
          <button
            onClick={() => setActiveTab('list')}
            className={`flex-1 px-4 py-2 rounded-lg font-medium transition-colors ${
              activeTab === 'list'
                ? 'bg-purple-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            View Students ({students.length})
          </button>
        </div>
      </div>

      {/* Registration Form - Always visible on desktop, conditional on mobile */}
      <div className={`bg-white rounded-xl shadow-lg p-4 lg:p-6 ${activeTab !== 'form' ? 'lg:block hidden' : 'block'}`}>
        <div className="flex items-center justify-between mb-6">
          <h5 className="text-lg font-semibold text-gray-900">
            {editingId ? 'Update Student' : 'Register New Student'}
          </h5>
          {editingId && (
            <button
              onClick={clearForm}
              className="px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors text-sm"
            >
              Cancel Edit
            </button>
          )}
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="form-group">
            <label className="block text-sm font-medium text-gray-700 mb-2">Name *</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              placeholder="Enter full name"
              required
            />
          </div>
          
          <div className="form-group">
            <label className="block text-sm font-medium text-gray-700 mb-2">Mobile *</label>
            <input
              type="tel"
              name="mobile"
              value={formData.mobile}
              onChange={handleInputChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              placeholder="10-digit number"
              maxLength="10"
              required
            />
          </div>
          
          <div className="form-group">
            <label className="block text-sm font-medium text-gray-700 mb-2">Email *</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              placeholder="Enter email address"
              required
            />
          </div>
          
          <div className="form-group">
            <label className="block text-sm font-medium text-gray-700 mb-2">Course *</label>
            <select
              name="course"
              value={formData.course}
              onChange={handleInputChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              required
            >
              <option value="">Select course</option>
              <option value="Math">Mathematics</option>
              <option value="Science">Science</option>
              <option value="English">English</option>
              <option value="History">History</option>
            </select>
          </div>
        </div>
        
        <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-3 mt-6">
          <button
            onClick={registerStudent}
            className="px-6 py-3 bg-gradient-to-r from-purple-600 to-indigo-500 text-white rounded-lg hover:from-purple-700 hover:to-indigo-600 transition-all transform hover:-translate-y-0.5 shadow-lg hover:shadow-xl font-medium"
          >
            {editingId ? 'Update Student' : 'Register Student'}
          </button>
          <button
            onClick={clearForm}
            className="px-6 py-3 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors"
          >
            Clear Form
          </button>
        </div>
      </div>

      {/* Students Section - Always visible on desktop, conditional on mobile */}
      <div className={`bg-white rounded-xl shadow-lg p-4 lg:p-6 ${activeTab !== 'list' ? 'lg:block hidden' : 'block'}`}>
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6">
          <h5 className="text-lg font-semibold text-gray-900 mb-4 lg:mb-0">
            Registered Students ({filteredStudents.length})
          </h5>
          
          {/* Search and Sort Controls */}
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full sm:w-64 px-4 py-2 pl-10 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                placeholder="Search students..."
              />
              <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
                <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
            </div>
            
            {/* Mobile Sort Buttons */}
            <div className="flex flex-wrap gap-2 lg:hidden">
              <button
                onClick={() => requestSort('name')}
                className="px-3 py-1 text-xs bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
              >
                Name {getSortIcon('name')}
              </button>
              <button
                onClick={() => requestSort('course')}
                className="px-3 py-1 text-xs bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
              >
                Course {getSortIcon('course')}
              </button>
              <button
                onClick={() => requestSort('registrationDate')}
                className="px-3 py-1 text-xs bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
              >
                Date {getSortIcon('registrationDate')}
              </button>
            </div>
          </div>
        </div>

        {/* Desktop Table */}
        <div className="hidden lg:block overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-gradient-to-r from-purple-600 to-indigo-500 text-white">
                <th 
                  className="px-4 py-3 text-left cursor-pointer hover:bg-purple-700 transition-colors"
                  onClick={() => requestSort('name')}
                >
                  <div className="flex items-center">
                    Name
                    <span className="ml-1 text-sm">{getSortIcon('name')}</span>
                  </div>
                </th>
                <th className="px-4 py-3 text-left">Mobile</th>
                <th className="px-4 py-3 text-left">Email</th>
                <th 
                  className="px-4 py-3 text-left cursor-pointer hover:bg-purple-700 transition-colors"
                  onClick={() => requestSort('course')}
                >
                  <div className="flex items-center">
                    Course
                    <span className="ml-1 text-sm">{getSortIcon('course')}</span>
                  </div>
                </th>
                <th 
                  className="px-4 py-3 text-left cursor-pointer hover:bg-purple-700 transition-colors"
                  onClick={() => requestSort('registrationDate')}
                >
                  <div className="flex items-center">
                    Registration Date
                    <span className="ml-1 text-sm">{getSortIcon('registrationDate')}</span>
                  </div>
                </th>
                <th className="px-4 py-3 text-left">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredStudents.map((student) => (
                <tr key={student.id} className="border-b border-gray-200 hover:bg-gray-50 transition-colors">
                  <td className="px-4 py-3 font-medium text-gray-900">{student.name}</td>
                  <td className="px-4 py-3">
                    <a href={`tel:${student.mobile}`} className="text-blue-600 hover:text-blue-800 transition-colors">
                      {student.mobile}
                    </a>
                  </td>
                  <td className="px-4 py-3">
                    <a href={`mailto:${student.email}`} className="text-blue-600 hover:text-blue-800 transition-colors break-all">
                      {student.email}
                    </a>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getCourseColor(student.course)}`}>
                      {student.course}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-500">{student.registrationDate}</td>
                  <td className="px-4 py-3">
                    <div className="flex space-x-2">
                      <button
                        onClick={() => editStudent(student.id)}
                        className="px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors text-sm flex items-center"
                      >
                        <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                        </svg>
                        Edit
                      </button>
                      <button
                        onClick={() => deleteStudent(student.id)}
                        className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600 transition-colors text-sm flex items-center"
                      >
                        <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Cards */}
        <div className="lg:hidden space-y-4">
          {filteredStudents.map((student) => (
            <div key={student.id} className="bg-gray-50 rounded-lg p-4 border border-gray-200 hover:border-purple-300 transition-colors">
              <div className="space-y-3">
                {/* Header */}
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-semibold text-gray-900 text-lg">{student.name}</h3>
                    <p className="text-sm text-gray-500">{student.email}</p>
                  </div>
                  <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getCourseColor(student.course)}`}>
                    {student.course}
                  </span>
                </div>
                
                {/* Contact Info */}
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-gray-500 block text-xs">Mobile</span>
                    <a href={`tel:${student.mobile}`} className="text-blue-600 hover:text-blue-800">
                      {student.mobile}
                    </a>
                  </div>
                  <div>
                    <span className="text-gray-500 block text-xs">Registered</span>
                    <span className="text-gray-700">{student.registrationDate}</span>
                  </div>
                </div>
                
                {/* Actions */}
                <div className="flex space-x-2 pt-2 border-t border-gray-200">
                  <button
                    onClick={() => editStudent(student.id)}
                    className="flex-1 px-3 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors text-sm flex items-center justify-center"
                  >
                    <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                    </svg>
                    Edit
                  </button>
                  <button
                    onClick={() => deleteStudent(student.id)}
                    className="flex-1 px-3 py-2 bg-red-500 text-white rounded hover:bg-red-600 transition-colors text-sm flex items-center justify-center"
                  >
                    <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* No Results Message */}
        {filteredStudents.length === 0 && (
          <div className="text-center py-12">
            <div className="text-gray-400 text-6xl mb-4">👨‍🎓</div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              {students.length === 0 ? 'No students registered yet' : 'No students found'}
            </h3>
            <p className="text-gray-500 max-w-md mx-auto">
              {students.length === 0 
                ? 'Start by registering your first student using the form above.'
                : 'Try adjusting your search terms to find what you\'re looking for.'
              }
            </p>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="text-center py-6 text-gray-600 border-t">
        © 2025 Tipsgalwar. All rights reserved. <span className="text-purple-600">UID: TGW-2025-XYZ123</span>
      </div>
    </div>
  );
};

export default AddStudent;