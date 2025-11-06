import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import UploadBlogs from './pages/UploadBlogs';
import ManageBlogs from './pages/ManageBlogs';
import AllQueries from './pages/AllQueries';
import ExamRegistrations from './pages/ExamRegistrations';
import ExamResults from './pages/ExamResults';
import AddStudent from './pages/AddStudent';

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <Router>
      <div className="flex h-screen bg-gray-50">
        {/* Sidebar */}
        <div className={`fixed inset-y-0 left-0 z-50 w-64 transform ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0 lg:static lg:inset-0 transition duration-300 ease-in-out`}>
          <Sidebar onClose={() => setSidebarOpen(false)} />
        </div>

        {/* Main Content */}
        <div className="flex-1 flex flex-col lg:ml-0">
          <Navbar onMenuClick={() => setSidebarOpen(!sidebarOpen)} />
          
          <main className="flex-1 overflow-y-auto p-6">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/upload-blogs" element={<UploadBlogs />} />
              <Route path="/manage-blogs" element={<ManageBlogs />} />
              <Route path="/all-queries" element={<AllQueries />} />
              <Route path="/exam-registrations" element={<ExamRegistrations />} />
              <Route path="/exam-results" element={<ExamResults />} />
              <Route path="/add-student" element={<AddStudent />} />
            </Routes>
          </main>
        </div>

        {/* Overlay for mobile */}
        {sidebarOpen && (
          <div 
            className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          ></div>
        )}
      </div>
    </Router>
  );
}

export default App;