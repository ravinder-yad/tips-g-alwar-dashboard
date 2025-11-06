import React, { useState, useEffect } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';

const ExamRegistrations = () => {
  const [students, setStudents] = useLocalStorage('examStudents', []);
  const [editingId, setEditingId] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredStudents, setFilteredStudents] = useState([]);
  const [sortConfig, setSortConfig] = useState({ key: '', direction: '' });

  const [formData, setFormData] = useState({
    name: '',
    mobile: '',
    email: '',
    institute: '',
    education: '',
    city: ''
  });

  // Initialize with sample data if empty
  useEffect(() => {
    if (students.length === 0) {
      const sampleStudents = [
        {
          id: 1,
          name: 'Ravinder Yadav',
          mobile: '9876543210',
          email: 'ravinder.yadav@example.com',
          institute: 'Delhi University',
          education: 'B.Tech',
          city: 'Delhi',
          registrationDate: '2025-05-25',
          timestamp: 'May 25, 2025 10:00 AM'
        },
        {
          id: 2,
          name: 'Rishabh Jain',
          mobile: '9123456789',
          email: 'rishabh.jain@example.com',
          institute: 'IIT Bombay',
          education: 'M.Tech',
          city: 'Mumbai',
          registrationDate: '2025-05-24',
          timestamp: 'May 24, 2025 02:30 PM'
        },
        {
          id: 3,
          name: 'Himesh Kumar',
          mobile: '9234567890',
          email: 'himesh.k@example.com',
          institute: 'NIT Jaipur',
          education: 'B.Sc',
          city: 'Jaipur',
          registrationDate: '2025-05-23',
          timestamp: 'May 23, 2025 09:15 AM'
        },
        {
          id: 4,
          name: 'Mayanth Singh',
          mobile: '9345678901',
          email: 'mayanth.s@example.com',
          institute: 'Anna University',
          education: 'B.E',
          city: 'Chennai',
          registrationDate: '2025-05-22',
          timestamp: 'May 22, 2025 04:45 PM'
        },
        {
          id: 5,
          name: 'Neha Sharma',
          mobile: '9456789012',
          email: 'neha.sharma@example.com',
          institute: 'JNU',
          education: 'M.A',
          city: 'Delhi',
          registrationDate: '2025-05-21',
          timestamp: 'May 21, 2025 11:20 AM'
        },
        {
          id: 6,
          name: 'Akash Verma',
          mobile: '9567890123',
          email: 'akash.verma@example.com',
          institute: 'IIT Kanpur',
          education: 'B.Tech',
          city: 'Kanpur',
          registrationDate: '2025-05-20',
          timestamp: 'May 20, 2025 03:10 PM'
        },
        {
          id: 7,
          name: 'Pooja Singh',
          mobile: '9678901234',
          email: 'pooja.singh@example.com',
          institute: 'BHU',
          education: 'B.A',
          city: 'Varanasi',
          registrationDate: '2025-05-19',
          timestamp: 'May 19, 2025 08:50 AM'
        },
        {
          id: 8,
          name: 'Vikram Rathore',
          mobile: '9789012345',
          email: 'vikram.rathore@example.com',
          institute: 'IIM Ahmedabad',
          education: 'MBA',
          city: 'Ahmedabad',
          registrationDate: '2025-05-18',
          timestamp: 'May 18, 2025 01:25 PM'
        },
        {
          id: 9,
          name: 'Anjali Gupta',
          mobile: '9890123456',
          email: 'anjali.gupta@example.com',
          institute: 'Pune University',
          education: 'M.Sc',
          city: 'Pune',
          registrationDate: '2025-05-17',
          timestamp: 'May 17, 2025 06:30 PM'
        },
        {
          id: 10,
          name: 'Rahul Mehra',
          mobile: '9901234567',
          email: 'rahul.mehra@example.com',
          institute: 'VIT Vellore',
          education: 'B.Tech',
          city: 'Vellore',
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
        student.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
        student.mobile.includes(searchQuery) ||
        student.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
        student.institute.toLowerCase().includes(searchQuery.toLowerCase())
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
      alert('Please enter valid email');
      return false;
    }
    if (!data.institute.trim()) {
      alert('Please enter institute name');
      return false;
    }
    if (!data.education) {
      alert('Please select education');
      return false;
    }
    if (!data.city.trim()) {
      alert('Please enter city');
      return false;
    }
    return true;
  };

  const registerStudent = () => {
    if (!validateStudent(formData)) return;

    const studentData = {
      id: editingId || Date.now(),
      name: formData.name.trim(),
      mobile: formData.mobile.trim(),
      email: formData.email.trim(),
      institute: formData.institute.trim(),
      education: formData.education,
      city: formData.city.trim(),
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
    } else {
      setStudents([studentData, ...students]);
    }

    clearForm();
    alert(editingId ? 'Student updated successfully!' : 'Student registered successfully!');
  };

  const editStudent = (id) => {
    const student = students.find(s => s.id === id);
    setFormData({
      name: student.name,
      mobile: student.mobile,
      email: student.email,
      institute: student.institute,
      education: student.education,
      city: student.city
    });
    setEditingId(id);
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
      institute: '',
      education: '',
      city: ''
    });
    setEditingId(null);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
        <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-4 lg:mb-0">Exam Registrations</h1>
        <div className="text-sm text-gray-500 bg-purple-50 px-3 py-2 rounded-lg">
          Total Students: <span className="font-bold text-purple-600">{students.length}</span>
        </div>
      </div>

      {/* Registration Form */}
      <div className="bg-white rounded-xl shadow-lg p-4 lg:p-6">
        <h5 className="text-lg font-semibold text-gray-900 mb-4">
          {editingId ? 'Update Student' : 'Register New Student'}
        </h5>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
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
              placeholder="10-digit mobile number"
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
            <label className="block text-sm font-medium text-gray-700 mb-2">Institute *</label>
            <input
              type="text"
              name="institute"
              value={formData.institute}
              onChange={handleInputChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              placeholder="Enter institute name"
              required
            />
          </div>
          
          <div className="form-group">
            <label className="block text-sm font-medium text-gray-700 mb-2">Education *</label>
            <select
              name="education"
              value={formData.education}
              onChange={handleInputChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              required
            >
              <option value="">Select education level</option>
              <option value="B.Tech">B.Tech</option>
              <option value="M.Tech">M.Tech</option>
              <option value="B.Sc">B.Sc</option>
              <option value="B.E">B.E</option>
              <option value="M.A">M.A</option>
              <option value="B.A">B.A</option>
              <option value="MBA">MBA</option>
              <option value="M.Sc">M.Sc</option>
              <option value="BBA">BBA</option>
              <option value="Ph.D">Ph.D</option>
            </select>
          </div>
          
          <div className="form-group">
            <label className="block text-sm font-medium text-gray-700 mb-2">City *</label>
            <input
              type="text"
              name="city"
              value={formData.city}
              onChange={handleInputChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              placeholder="Enter city"
              required
            />
          </div>
        </div>
        
        <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-3 mt-6">
          <button
            onClick={registerStudent}
            className="px-6 py-2 bg-gradient-to-r from-purple-600 to-indigo-500 text-white rounded-lg hover:from-purple-700 hover:to-indigo-600 transition-all transform hover:-translate-y-0.5 shadow-lg hover:shadow-xl"
          >
            {editingId ? 'Update Student' : 'Register Student'}
          </button>
          <button
            onClick={clearForm}
            className="px-6 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors"
          >
            Clear Form
          </button>
          {editingId && (
            <button
              onClick={clearForm}
              className="px-6 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors"
            >
              Cancel Edit
            </button>
          )}
        </div>
      </div>

      {/* Students Section */}
      <div className="bg-white rounded-xl shadow-lg p-4 lg:p-6">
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
                onClick={() => requestSort('city')}
                className="px-3 py-1 text-xs bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
              >
                City {getSortIcon('city')}
              </button>
              <button
                onClick={() => requestSort('timestamp')}
                className="px-3 py-1 text-xs bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
              >
                Date {getSortIcon('timestamp')}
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
                  onClick={() => requestSort('institute')}
                >
                  <div className="flex items-center">
                    Institute
                    <span className="ml-1 text-sm">{getSortIcon('institute')}</span>
                  </div>
                </th>
                <th className="px-4 py-3 text-left">Education</th>
                <th 
                  className="px-4 py-3 text-left cursor-pointer hover:bg-purple-700 transition-colors"
                  onClick={() => requestSort('city')}
                >
                  <div className="flex items-center">
                    City
                    <span className="ml-1 text-sm">{getSortIcon('city')}</span>
                  </div>
                </th>
                <th 
                  className="px-4 py-3 text-left cursor-pointer hover:bg-purple-700 transition-colors"
                  onClick={() => requestSort('timestamp')}
                >
                  <div className="flex items-center">
                    Registered
                    <span className="ml-1 text-sm">{getSortIcon('timestamp')}</span>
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
                  <td className="px-4 py-3">{student.institute}</td>
                  <td className="px-4 py-3">
                    <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                      {student.education}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                      {student.city}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-500">{student.timestamp}</td>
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
                  <h3 className="font-semibold text-gray-900 text-lg">{student.name}</h3>
                  <span className="text-xs bg-purple-100 text-purple-800 px-2 py-1 rounded-full">
                    {student.education}
                  </span>
                </div>
                
                {/* Contact Info */}
                <div className="grid grid-cols-1 gap-2 text-sm">
                  <div className="flex items-center">
                    <svg className="w-4 h-4 text-gray-400 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                    <a href={`tel:${student.mobile}`} className="text-blue-600 hover:text-blue-800">
                      {student.mobile}
                    </a>
                  </div>
                  
                  <div className="flex items-center">
                    <svg className="w-4 h-4 text-gray-400 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                    <a href={`mailto:${student.email}`} className="text-blue-600 hover:text-blue-800 break-all">
                      {student.email}
                    </a>
                  </div>
                </div>
                
                {/* Institute and City */}
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-gray-500 block text-xs">Institute</span>
                    <span className="font-medium">{student.institute}</span>
                  </div>
                  <div>
                    <span className="text-gray-500 block text-xs">City</span>
                    <span className="font-medium bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs">
                      {student.city}
                    </span>
                  </div>
                </div>
                
                {/* Timestamp */}
                <div className="text-xs text-gray-500">
                  Registered: {student.timestamp}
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
            <div className="text-gray-400 text-6xl mb-4">📝</div>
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

export default ExamRegistrations;