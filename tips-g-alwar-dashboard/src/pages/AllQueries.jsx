import React, { useState } from 'react';

const AllQueries = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortConfig, setSortConfig] = useState({ key: '', direction: '' });

  const queries = [
    {
      name: 'Ravinder Yadav',
      mobile: '9876543210',
      email: 'ravinder.yadav@example.com',
      institute: 'Delhi University',
      education: 'B.Tech',
      city: 'Delhi',
      timestamp: 'May 25, 2025 10:00 AM'
    },
    {
      name: 'Rishabh Jain',
      mobile: '9123456789',
      email: 'rishabh.jain@example.com',
      institute: 'IIT Bombay',
      education: 'M.Tech',
      city: 'Mumbai',
      timestamp: 'May 24, 2025 02:30 PM'
    },
    {
      name: 'Himesh Kumar',
      mobile: '9234567890',
      email: 'himesh.k@example.com',
      institute: 'NIT Jaipur',
      education: 'B.Sc',
      city: 'Jaipur',
      timestamp: 'May 23, 2025 09:15 AM'
    },
    {
      name: 'Mayanth Singh',
      mobile: '9345678901',
      email: 'mayanth.s@example.com',
      institute: 'Anna University',
      education: 'B.E',
      city: 'Chennai',
      timestamp: 'May 22, 2025 04:45 PM'
    },
    {
      name: 'Neha Sharma',
      mobile: '9456789012',
      email: 'neha.sharma@example.com',
      institute: 'JNU',
      education: 'M.A',
      city: 'Delhi',
      timestamp: 'May 21, 2025 11:20 AM'
    },
    {
      name: 'Akash Verma',
      mobile: '9567890123',
      email: 'akash.verma@example.com',
      institute: 'IIT Kanpur',
      education: 'B.Tech',
      city: 'Kanpur',
      timestamp: 'May 20, 2025 03:10 PM'
    },
    {
      name: 'Pooja Singh',
      mobile: '9678901234',
      email: 'pooja.singh@example.com',
      institute: 'BHU',
      education: 'B.A',
      city: 'Varanasi',
      timestamp: 'May 19, 2025 08:50 AM'
    },
    {
      name: 'Vikram Rathore',
      mobile: '9789012345',
      email: 'vikram.rathore@example.com',
      institute: 'IIM Ahmedabad',
      education: 'MBA',
      city: 'Ahmedabad',
      timestamp: 'May 18, 2025 01:25 PM'
    },
    {
      name: 'Anjali Gupta',
      mobile: '9890123456',
      email: 'anjali.gupta@example.com',
      institute: 'Pune University',
      education: 'M.Sc',
      city: 'Pune',
      timestamp: 'May 17, 2025 06:30 PM'
    },
    {
      name: 'Rahul Mehra',
      mobile: '9901234567',
      email: 'rahul.mehra@example.com',
      institute: 'VIT Vellore',
      education: 'B.Tech',
      city: 'Vellore',
      timestamp: 'May 16, 2025 10:40 AM'
    },
    {
      name: 'Sneha Kapoor',
      mobile: '9012345678',
      email: 'sneha.kapoor@example.com',
      institute: 'Amity University',
      education: 'BBA',
      city: 'Noida',
      timestamp: 'May 15, 2025 02:55 PM'
    },
    {
      name: 'Karan Malhotra',
      mobile: '9123456780',
      email: 'karan.malhotra@example.com',
      institute: 'IISc Bangalore',
      education: 'Ph.D',
      city: 'Bangalore',
      timestamp: 'May 14, 2025 07:10 PM'
    },
    {
      name: 'Priya Patel',
      mobile: '9234567891',
      email: 'priya.patel@example.com',
      institute: 'Gujarat University',
      education: 'B.Com',
      city: 'Ahmedabad',
      timestamp: 'May 13, 2025 09:30 AM'
    },
    {
      name: 'Rajesh Kumar',
      mobile: '9345678902',
      email: 'rajesh.kumar@example.com',
      institute: 'DU',
      education: 'B.A',
      city: 'Delhi',
      timestamp: 'May 12, 2025 11:45 AM'
    },
    {
      name: 'Sunita Reddy',
      mobile: '9456789013',
      email: 'sunita.reddy@example.com',
      institute: 'Osmania University',
      education: 'B.Sc',
      city: 'Hyderabad',
      timestamp: 'May 11, 2025 03:20 PM'
    },
    {
      name: 'Amit Sharma',
      mobile: '9567890124',
      email: 'amit.sharma@example.com',
      institute: 'Panjab University',
      education: 'M.Tech',
      city: 'Chandigarh',
      timestamp: 'May 10, 2025 10:15 AM'
    },
    {
      name: 'Deepak Verma',
      mobile: '9678901235',
      email: 'deepak.verma@example.com',
      institute: 'BIT Mesra',
      education: 'B.Tech',
      city: 'Ranchi',
      timestamp: 'May 9, 2025 02:40 PM'
    },
    {
      name: 'Meera Nair',
      mobile: '9789012346',
      email: 'meera.nair@example.com',
      institute: 'Kerala University',
      education: 'M.A',
      city: 'Thiruvananthapuram',
      timestamp: 'May 8, 2025 05:30 PM'
    },
    {
      name: 'Sanjay Das',
      mobile: '9890123457',
      email: 'sanjay.das@example.com',
      institute: 'Jadavpur University',
      education: 'B.E',
      city: 'Kolkata',
      timestamp: 'May 7, 2025 09:25 AM'
    },
    {
      name: 'Anita Joshi',
      mobile: '9901234568',
      email: 'anita.joshi@example.com',
      institute: 'Savitribai Phule University',
      education: 'M.Sc',
      city: 'Pune',
      timestamp: 'May 6, 2025 01:50 PM'
    },
    {
      name: 'Vishal Tiwari',
      mobile: '9012345679',
      email: 'vishal.tiwari@example.com',
      institute: 'Lucknow University',
      education: 'BBA',
      city: 'Lucknow',
      timestamp: 'May 5, 2025 04:15 PM'
    },
    {
      name: 'Kavita Singh',
      mobile: '9123456781',
      email: 'kavita.singh@example.com',
      institute: 'Banaras Hindu University',
      education: 'B.A',
      city: 'Varanasi',
      timestamp: 'May 4, 2025 10:30 AM'
    },
    {
      name: 'Rohit Mehta',
      mobile: '9234567892',
      email: 'rohit.mehta@example.com',
      institute: 'GGSIPU',
      education: 'B.Tech',
      city: 'Delhi',
      timestamp: 'May 3, 2025 02:00 PM'
    },
    {
      name: 'Sonia Gupta',
      mobile: '9345678903',
      email: 'sonia.gupta@example.com',
      institute: 'MDU',
      education: 'M.Com',
      city: 'Rohtak',
      timestamp: 'May 2, 2025 11:10 AM'
    },
    {
      name: 'Alok Pandey',
      mobile: '9456789014',
      email: 'alok.pandey@example.com',
      institute: 'Allahabad University',
      education: 'B.Sc',
      city: 'Allahabad',
      timestamp: 'May 1, 2025 03:45 PM'
    },
    {
      name: 'Nisha Yadav',
      mobile: '9567890125',
      email: 'nisha.yadav@example.com',
      institute: 'AMU',
      education: 'B.A',
      city: 'Aligarh',
      timestamp: 'April 30, 2025 09:20 AM'
    },
    {
      name: 'Manoj Kumar',
      mobile: '9678901236',
      email: 'manoj.kumar@example.com',
      institute: 'DTU',
      education: 'B.Tech',
      city: 'Delhi',
      timestamp: 'April 29, 2025 01:35 PM'
    },
    {
      name: 'Preeti Sharma',
      mobile: '9789012347',
      email: 'preeti.sharma@example.com',
      institute: 'IP University',
      education: 'MBA',
      city: 'Delhi',
      timestamp: 'April 28, 2025 04:50 PM'
    },
    {
      name: 'Arun Singh',
      mobile: '9890123458',
      email: 'arun.singh@example.com',
      institute: 'JMI',
      education: 'M.A',
      city: 'Delhi',
      timestamp: 'April 27, 2025 10:05 AM'
    },
    {
      name: 'Divya Patel',
      mobile: '9901234569',
      email: 'divya.patel@example.com',
      institute: 'Gujarat University',
      education: 'B.Com',
      city: 'Ahmedabad',
      timestamp: 'April 26, 2025 02:25 PM'
    }
  ];

  // Filter queries based on search term
  const filteredQueries = queries.filter(query =>
    query.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    query.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    query.mobile.includes(searchTerm) ||
    query.city.toLowerCase().includes(searchTerm.toLowerCase()) ||
    query.institute.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Sort queries
  const sortedQueries = React.useMemo(() => {
    if (!sortConfig.key) return filteredQueries;

    return [...filteredQueries].sort((a, b) => {
      if (a[sortConfig.key] < b[sortConfig.key]) {
        return sortConfig.direction === 'ascending' ? -1 : 1;
      }
      if (a[sortConfig.key] > b[sortConfig.key]) {
        return sortConfig.direction === 'ascending' ? 1 : -1;
      }
      return 0;
    });
  }, [filteredQueries, sortConfig]);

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

  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
        <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-4 lg:mb-0">All Queries</h1>
        
        {/* Search Box */}
        <div className="w-full lg:w-auto">
          <div className="relative">
            <input
              type="text"
              placeholder="Search by name, email, mobile, city..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full lg:w-80 px-4 py-2 pl-10 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            />
            <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
              <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-lg shadow p-4">
          <div className="text-sm text-gray-500">Total Queries</div>
          <div className="text-2xl font-bold text-purple-600">{queries.length}</div>
        </div>
        <div className="bg-white rounded-lg shadow p-4">
          <div className="text-sm text-gray-500">This Month</div>
          <div className="text-2xl font-bold text-green-600">15</div>
        </div>
        <div className="bg-white rounded-lg shadow p-4">
          <div className="text-sm text-gray-500">Last Month</div>
          <div className="text-2xl font-bold text-blue-600">15</div>
        </div>
        <div className="bg-white rounded-lg shadow p-4">
          <div className="text-sm text-gray-500">Cities</div>
          <div className="text-2xl font-bold text-orange-600">12</div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-lg p-4 lg:p-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-4">
          <h5 className="text-lg font-semibold text-gray-900 mb-2 lg:mb-0">All Queries ({sortedQueries.length})</h5>
          
          {/* Sort Buttons for Mobile */}
          <div className="flex flex-wrap gap-2 lg:hidden">
            <button
              onClick={() => requestSort('name')}
              className="px-3 py-1 text-xs bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
            >
              Name {getSortIcon('name')}
            </button>
            <button
              onClick={() => requestSort('timestamp')}
              className="px-3 py-1 text-xs bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
            >
              Date {getSortIcon('timestamp')}
            </button>
            <button
              onClick={() => requestSort('city')}
              className="px-3 py-1 text-xs bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
            >
              City {getSortIcon('city')}
            </button>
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
                    <span className="ml-1">{getSortIcon('name')}</span>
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
                    <span className="ml-1">{getSortIcon('institute')}</span>
                  </div>
                </th>
                <th className="px-4 py-3 text-left">Education</th>
                <th 
                  className="px-4 py-3 text-left cursor-pointer hover:bg-purple-700 transition-colors"
                  onClick={() => requestSort('city')}
                >
                  <div className="flex items-center">
                    City
                    <span className="ml-1">{getSortIcon('city')}</span>
                  </div>
                </th>
                <th 
                  className="px-4 py-3 text-left cursor-pointer hover:bg-purple-700 transition-colors"
                  onClick={() => requestSort('timestamp')}
                >
                  <div className="flex items-center">
                    Timestamp
                    <span className="ml-1">{getSortIcon('timestamp')}</span>
                  </div>
                </th>
              </tr>
            </thead>
            <tbody>
              {sortedQueries.map((query, index) => (
                <tr 
                  key={index} 
                  className="border-b border-gray-200 hover:bg-gray-50 transition-colors"
                >
                  <td className="px-4 py-3 font-medium text-gray-900">{query.name}</td>
                  <td className="px-4 py-3">
                    <a href={`tel:${query.mobile}`} className="text-blue-600 hover:text-blue-800">
                      {query.mobile}
                    </a>
                  </td>
                  <td className="px-4 py-3">
                    <a href={`mailto:${query.email}`} className="text-blue-600 hover:text-blue-800 break-all">
                      {query.email}
                    </a>
                  </td>
                  <td className="px-4 py-3">{query.institute}</td>
                  <td className="px-4 py-3">
                    <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                      {query.education}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                      {query.city}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-500">{query.timestamp}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Cards */}
        <div className="lg:hidden space-y-4">
          {sortedQueries.map((query, index) => (
            <div key={index} className="bg-gray-50 rounded-lg p-4 border border-gray-200">
              <div className="space-y-3">
                <div className="flex justify-between items-start">
                  <h3 className="font-semibold text-gray-900">{query.name}</h3>
                  <span className="text-xs bg-purple-100 text-purple-800 px-2 py-1 rounded-full">
                    {query.education}
                  </span>
                </div>
                
                <div className="grid grid-cols-2 gap-2 text-sm">
                  <div>
                    <span className="text-gray-500">Mobile:</span>
                    <a href={`tel:${query.mobile}`} className="ml-1 text-blue-600 block">
                      {query.mobile}
                    </a>
                  </div>
                  <div>
                    <span className="text-gray-500">City:</span>
                    <span className="ml-1 font-medium">{query.city}</span>
                  </div>
                  <div className="col-span-2">
                    <span className="text-gray-500">Email:</span>
                    <a href={`mailto:${query.email}`} className="ml-1 text-blue-600 break-all block">
                      {query.email}
                    </a>
                  </div>
                  <div className="col-span-2">
                    <span className="text-gray-500">Institute:</span>
                    <span className="ml-1">{query.institute}</span>
                  </div>
                  <div className="col-span-2">
                    <span className="text-gray-500">Date:</span>
                    <span className="ml-1 text-sm text-gray-600">{query.timestamp}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* No Results Message */}
        {sortedQueries.length === 0 && (
          <div className="text-center py-8">
            <div className="text-gray-400 text-6xl mb-4">🔍</div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">No queries found</h3>
            <p className="text-gray-500">Try adjusting your search terms</p>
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

export default AllQueries;