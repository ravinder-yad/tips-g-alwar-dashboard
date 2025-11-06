import React, { useState, useEffect } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';

const ExamResults = () => {
  const [students, setStudents] = useLocalStorage('examStudents', []);
  const [searchName, setSearchName] = useState('');
  const [filteredResults, setFilteredResults] = useState([]);
  const [sortConfig, setSortConfig] = useState({ key: '', direction: '' });
  const [viewMode, setViewMode] = useState('all'); // 'all', 'passed', 'failed'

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
          timestamp: 'May 25, 2025 10:00 AM',
          score: 85,
          total: 100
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
          timestamp: 'May 24, 2025 02:30 PM',
          score: 92,
          total: 100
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
          timestamp: 'May 23, 2025 09:15 AM',
          score: 78,
          total: 100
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
          timestamp: 'May 22, 2025 04:45 PM',
          score: 45,
          total: 100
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
          timestamp: 'May 21, 2025 11:20 AM',
          score: 88,
          total: 100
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
          timestamp: 'May 20, 2025 03:10 PM',
          score: 35,
          total: 100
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
          timestamp: 'May 19, 2025 08:50 AM',
          score: 95,
          total: 100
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
          timestamp: 'May 18, 2025 01:25 PM',
          score: 82,
          total: 100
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
          timestamp: 'May 17, 2025 06:30 PM',
          score: 28,
          total: 100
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
          timestamp: 'May 16, 2025 10:40 AM',
          score: 76,
          total: 100
        }
      ];
      setStudents(sampleStudents);
    }
  }, [students.length, setStudents]);

  useEffect(() => {
    filterResults();
  }, [students, searchName, viewMode, sortConfig]);

  const filterResults = () => {
    let filtered = students;

    // Apply search filter
    if (searchName.trim()) {
      filtered = students.filter(s => 
        s.name.toLowerCase().includes(searchName.toLowerCase()) ||
        s.mobile.includes(searchName)
      );
    }

    // Apply view mode filter
    if (viewMode === 'passed') {
      filtered = filtered.filter(s => (s.score || 0) >= 33);
    } else if (viewMode === 'failed') {
      filtered = filtered.filter(s => (s.score || 0) < 33);
    }

    // Apply sorting
    if (sortConfig.key) {
      filtered = [...filtered].sort((a, b) => {
        if (sortConfig.key === 'rank') {
          return sortConfig.direction === 'ascending' 
            ? (a.score || 0) - (b.score || 0)
            : (b.score || 0) - (a.score || 0);
        }
        
        if (a[sortConfig.key] < b[sortConfig.key]) {
          return sortConfig.direction === 'ascending' ? -1 : 1;
        }
        if (a[sortConfig.key] > b[sortConfig.key]) {
          return sortConfig.direction === 'ascending' ? 1 : -1;
        }
        return 0;
      });
    } else {
      // Default sort by score (rank)
      filtered = [...filtered].sort((a, b) => (b.score || 0) - (a.score || 0));
    }

    setFilteredResults(filtered);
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

  const checkResult = () => {
    if (!searchName.trim()) {
      alert('Please enter a name or mobile number.');
      return;
    }
    
    const filtered = students.filter(s => 
      s.name.toLowerCase().includes(searchName.toLowerCase()) ||
      s.mobile.includes(searchName)
    );
    
    if (filtered.length === 0) {
      alert('No results found for this search.');
      return;
    }
    
    setFilteredResults(filtered);
    setViewMode('all');
  };

  const showAllResults = () => {
    setFilteredResults(students);
    setSearchName('');
    setViewMode('all');
  };

  const editScore = (id) => {
    const student = students.find(s => s.id === id);
    const score = prompt('Enter new score (0-100):', student.score || '');
    
    if (score !== null && !isNaN(score) && score >= 0 && score <= 100) {
      const updatedStudents = students.map(s => 
        s.id === id ? { ...s, score: parseInt(score) } : s
      );
      setStudents(updatedStudents);
      alert('Score updated successfully!');
    } else if (score !== null) {
      alert('Invalid score. Please enter a number between 0 and 100.');
    }
  };

  const getGrade = (percentage) => {
    if (percentage >= 90) return { grade: 'A+', color: 'bg-green-100 text-green-800' };
    if (percentage >= 80) return { grade: 'A', color: 'bg-green-100 text-green-800' };
    if (percentage >= 70) return { grade: 'B+', color: 'bg-blue-100 text-blue-800' };
    if (percentage >= 60) return { grade: 'B', color: 'bg-blue-100 text-blue-800' };
    if (percentage >= 50) return { grade: 'C', color: 'bg-yellow-100 text-yellow-800' };
    if (percentage >= 33) return { grade: 'D', color: 'bg-orange-100 text-orange-800' };
    return { grade: 'F', color: 'bg-red-100 text-red-800' };
  };

  const getStatus = (score) => {
    return score >= 33 
      ? { status: 'Passed', color: 'bg-green-100 text-green-800' }
      : { status: 'Failed', color: 'bg-red-100 text-red-800' };
  };

  // Calculate statistics
  const stats = {
    total: students.length,
    passed: students.filter(s => (s.score || 0) >= 33).length,
    failed: students.filter(s => (s.score || 0) < 33).length,
    average: students.reduce((acc, s) => acc + (s.score || 0), 0) / students.length || 0
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
        <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-4 lg:mb-0">Exam Results</h1>
        <div className="text-sm text-gray-500 bg-purple-50 px-3 py-2 rounded-lg">
          Results: <span className="font-bold text-purple-600">{filteredResults.length}</span> students
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-lg shadow p-4 text-center">
          <div className="text-2xl font-bold text-purple-600">{stats.total}</div>
          <div className="text-sm text-gray-500">Total Students</div>
        </div>
        <div className="bg-white rounded-lg shadow p-4 text-center">
          <div className="text-2xl font-bold text-green-600">{stats.passed}</div>
          <div className="text-sm text-gray-500">Passed</div>
        </div>
        <div className="bg-white rounded-lg shadow p-4 text-center">
          <div className="text-2xl font-bold text-red-600">{stats.failed}</div>
          <div className="text-sm text-gray-500">Failed</div>
        </div>
        <div className="bg-white rounded-lg shadow p-4 text-center">
          <div className="text-2xl font-bold text-blue-600">{stats.average.toFixed(1)}%</div>
          <div className="text-sm text-gray-500">Average Score</div>
        </div>
      </div>

      {/* Search and Filter Section */}
      <div className="bg-white rounded-xl shadow-lg p-4 lg:p-6">
        <h5 className="text-lg font-semibold text-gray-900 mb-4">Check Exam Result</h5>
        
        <div className="space-y-4">
          {/* Search Input */}
          <div className="flex flex-col sm:flex-row gap-4 items-end">
            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Search by Name or Mobile
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={searchName}
                  onChange={(e) => setSearchName(e.target.value)}
                  className="w-full px-4 py-2 pl-10 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  placeholder="Enter name or mobile number..."
                  onKeyPress={(e) => e.key === 'Enter' && checkResult()}
                />
                <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
                  <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
              </div>
            </div>
            
            <div className="flex space-x-2 w-full sm:w-auto">
              <button
                onClick={checkResult}
                className="flex-1 sm:flex-none px-6 py-2 bg-gradient-to-r from-purple-600 to-indigo-500 text-white rounded-lg hover:from-purple-700 hover:to-indigo-600 transition-all transform hover:-translate-y-0.5 shadow-lg hover:shadow-xl"
              >
                Search
              </button>
              <button
                onClick={showAllResults}
                className="flex-1 sm:flex-none px-6 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors"
              >
                Show All
              </button>
            </div>
          </div>

          {/* Filter Buttons */}
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setViewMode('all')}
              className={`px-4 py-2 rounded-lg transition-colors ${
                viewMode === 'all' 
                  ? 'bg-purple-600 text-white' 
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              All Students
            </button>
            <button
              onClick={() => setViewMode('passed')}
              className={`px-4 py-2 rounded-lg transition-colors ${
                viewMode === 'passed' 
                  ? 'bg-green-600 text-white' 
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Passed
            </button>
            <button
              onClick={() => setViewMode('failed')}
              className={`px-4 py-2 rounded-lg transition-colors ${
                viewMode === 'failed' 
                  ? 'bg-red-600 text-white' 
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Failed
            </button>
          </div>

          {/* Mobile Sort Buttons */}
          <div className="flex flex-wrap gap-2 lg:hidden">
            <button
              onClick={() => requestSort('rank')}
              className="px-3 py-1 text-xs bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
            >
              Rank {getSortIcon('rank')}
            </button>
            <button
              onClick={() => requestSort('name')}
              className="px-3 py-1 text-xs bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
            >
              Name {getSortIcon('name')}
            </button>
            <button
              onClick={() => requestSort('score')}
              className="px-3 py-1 text-xs bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
            >
              Score {getSortIcon('score')}
            </button>
          </div>
        </div>
      </div>

      {/* Results Section */}
      <div className="bg-white rounded-xl shadow-lg p-4 lg:p-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6">
          <h5 className="text-lg font-semibold text-gray-900 mb-4 lg:mb-0">
            Exam Results ({filteredResults.length} students)
          </h5>
          
          <div className="text-sm text-gray-500">
            Showing: <span className="font-medium capitalize">{viewMode}</span> students
          </div>
        </div>

        {/* Desktop Table */}
        <div className="hidden lg:block overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-gradient-to-r from-purple-600 to-indigo-500 text-white">
                <th 
                  className="px-4 py-3 text-left cursor-pointer hover:bg-purple-700 transition-colors"
                  onClick={() => requestSort('rank')}
                >
                  <div className="flex items-center">
                    Rank
                    <span className="ml-1 text-sm">{getSortIcon('rank')}</span>
                  </div>
                </th>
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
                <th className="px-4 py-3 text-left">Institute</th>
                <th 
                  className="px-4 py-3 text-left cursor-pointer hover:bg-purple-700 transition-colors"
                  onClick={() => requestSort('score')}
                >
                  <div className="flex items-center">
                    Score
                    <span className="ml-1 text-sm">{getSortIcon('score')}</span>
                  </div>
                </th>
                <th className="px-4 py-3 text-left">Total</th>
                <th className="px-4 py-3 text-left">Percentage</th>
                <th className="px-4 py-3 text-left">Grade</th>
                <th className="px-4 py-3 text-left">Status</th>
                <th className="px-4 py-3 text-left">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredResults.map((result, index) => {
                const percentage = result.score ? ((result.score / result.total) * 100).toFixed(1) : 'N/A';
                const gradeInfo = percentage !== 'N/A' ? getGrade(parseFloat(percentage)) : { grade: 'N/A', color: 'bg-gray-100 text-gray-800' };
                const statusInfo = getStatus(result.score || 0);
                
                return (
                  <tr key={result.id} className="border-b border-gray-200 hover:bg-gray-50 transition-colors">
                    <td className="px-4 py-3">
                      <div className="flex items-center">
                        <span className={`font-bold text-lg ${
                          index === 0 ? 'text-yellow-500' : 
                          index === 1 ? 'text-gray-500' : 
                          index === 2 ? 'text-orange-500' : 
                          'text-gray-700'
                        }`}>
                          {index + 1}
                        </span>
                        {index < 3 && (
                          <span className="ml-2 text-xs bg-purple-100 text-purple-800 px-2 py-1 rounded-full">
                            {index === 0 ? '🥇' : index === 1 ? '🥈' : '🥉'}
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="px-4 py-3 font-medium text-gray-900">{result.name}</td>
                    <td className="px-4 py-3">
                      <a href={`tel:${result.mobile}`} className="text-blue-600 hover:text-blue-800 transition-colors">
                        {result.mobile}
                      </a>
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-600">{result.institute}</td>
                    <td className="px-4 py-3">
                      <span className="font-semibold text-gray-900">{result.score || 'N/A'}</span>
                    </td>
                    <td className="px-4 py-3 text-gray-600">{result.total}</td>
                    <td className="px-4 py-3">
                      <span className="font-semibold">{percentage !== 'N/A' ? `${percentage}%` : 'N/A'}</span>
                    </td>
                    <td className="px-4 py-3">
                      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${gradeInfo.color}`}>
                        {gradeInfo.grade}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${statusInfo.color}`}>
                        {statusInfo.status}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <button
                        onClick={() => editScore(result.id)}
                        className="px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors text-sm flex items-center"
                      >
                        <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                        </svg>
                        Edit
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Mobile Cards */}
        <div className="lg:hidden space-y-4">
          {filteredResults.map((result, index) => {
            const percentage = result.score ? ((result.score / result.total) * 100).toFixed(1) : 'N/A';
            const gradeInfo = percentage !== 'N/A' ? getGrade(parseFloat(percentage)) : { grade: 'N/A', color: 'bg-gray-100 text-gray-800' };
            const statusInfo = getStatus(result.score || 0);
            
            return (
              <div key={result.id} className="bg-gray-50 rounded-lg p-4 border border-gray-200 hover:border-purple-300 transition-colors">
                <div className="space-y-3">
                  {/* Header with Rank and Name */}
                  <div className="flex justify-between items-start">
                    <div className="flex items-center">
                      <span className={`font-bold text-lg mr-3 ${
                        index === 0 ? 'text-yellow-500' : 
                        index === 1 ? 'text-gray-500' : 
                        index === 2 ? 'text-orange-500' : 
                        'text-gray-700'
                      }`}>
                        #{index + 1}
                      </span>
                      <div>
                        <h3 className="font-semibold text-gray-900">{result.name}</h3>
                        <p className="text-sm text-gray-500">{result.institute}</p>
                      </div>
                    </div>
                    <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${statusInfo.color}`}>
                      {statusInfo.status}
                    </span>
                  </div>

                  {/* Score and Grade */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-purple-600">{result.score || 'N/A'}</div>
                      <div className="text-xs text-gray-500">Score</div>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-bold text-gray-900">{percentage}%</div>
                      <div className="text-xs text-gray-500">Percentage</div>
                    </div>
                  </div>

                  {/* Grade and Contact */}
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-gray-500 block text-xs">Grade</span>
                      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${gradeInfo.color}`}>
                        {gradeInfo.grade}
                      </span>
                    </div>
                    <div>
                      <span className="text-gray-500 block text-xs">Contact</span>
                      <a href={`tel:${result.mobile}`} className="text-blue-600 hover:text-blue-800 text-sm">
                        {result.mobile}
                      </a>
                    </div>
                  </div>

                  {/* Action Button */}
                  <div className="pt-2 border-t border-gray-200">
                    <button
                      onClick={() => editScore(result.id)}
                      className="w-full px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors text-sm flex items-center justify-center"
                    >
                      <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                      </svg>
                      Edit Score
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* No Results Message */}
        {filteredResults.length === 0 && (
          <div className="text-center py-12">
            <div className="text-gray-400 text-6xl mb-4">📊</div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              {students.length === 0 ? 'No exam results available' : 'No results found'}
            </h3>
            <p className="text-gray-500 max-w-md mx-auto">
              {students.length === 0 
                ? 'Register students first to view their exam results.'
                : 'Try adjusting your search terms or filters.'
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

export default ExamResults;