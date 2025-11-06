import React, { useState, useEffect } from 'react';

const ManageBlogs = () => {
  const [blogs, setBlogs] = useState([]);
  const [searchTitle, setSearchTitle] = useState('');
  const [searchCategory, setSearchCategory] = useState('');

  useEffect(() => {
    // Mock data - replace with actual API call
    const mockBlogs = [
      {
        id: 1,
        title: 'Software Engineering',
        content: 'Learn about modern software development practices...',
        category: 'technology'
      },
      {
        id: 2,
        title: 'Data Science',
        content: 'Introduction to data science and machine learning...',
        category: 'technology'
      }
    ];
    setBlogs(mockBlogs);
  }, []);

  const filteredBlogs = blogs.filter(blog =>
    blog.title.toLowerCase().includes(searchTitle.toLowerCase()) &&
    (searchCategory ? blog.category.includes(searchCategory) : true)
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-900">Manage Blogs</h1>
      </div>

      <div className="bg-white rounded-xl shadow-lg p-6">
        <h5 className="text-lg font-semibold text-gray-900 mb-4">Manage Your Blogs</h5>
        
        {/* Search Section */}
        <div className="mb-6 space-y-3">
          <div className="flex flex-col md:flex-row gap-3">
            <input
              type="text"
              value={searchTitle}
              onChange={(e) => setSearchTitle(e.target.value)}
              className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              placeholder="Search by title..."
            />
            <input
              type="text"
              value={searchCategory}
              onChange={(e) => setSearchCategory(e.target.value)}
              className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              placeholder="Search by category..."
            />
          </div>
        </div>

        {/* Blog Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredBlogs.map(blog => (
            <div key={blog.id} className="bg-white border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition-shadow">
              <div className="h-48 bg-gray-200 rounded-t-lg flex items-center justify-center">
                <span className="text-gray-500">Image Placeholder</span>
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-lg mb-2">{blog.title}</h3>
                <p className="text-gray-600 text-sm mb-4 line-clamp-3">{blog.content}</p>
                <div className="flex space-x-2">
                  <button className="px-3 py-1 bg-blue-500 text-white rounded text-sm hover:bg-blue-600">
                    Edit
                  </button>
                  <button className="px-3 py-1 bg-red-500 text-white rounded text-sm hover:bg-red-600">
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="text-center py-6 text-gray-600 border-t">
        © 2025 Tipsgalwar. All rights reserved. <span className="text-purple-600">UID: TGW-2025-XYZ123</span>
      </div>
    </div>
  );
};

export default ManageBlogs;