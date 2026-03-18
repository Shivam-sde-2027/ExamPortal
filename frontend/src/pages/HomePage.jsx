import React from 'react';
import { useAuth } from '../context/AuthContext.jsx';
import { Link } from 'react-router-dom';

const HomePage = () => {
  const { user } = useAuth();

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold mb-4">Welcome to the Exam Portal</h1>
      <p className="text-gray-700 mb-6">
        This portal allows admins to create exams and students to take them and view results.
      </p>

      {!user && (
        <div className="space-x-3">
          <Link
            to="/login"
            className="px-4 py-2 rounded-md bg-indigo-600 text-white hover:bg-indigo-700"
          >
            Login
          </Link>
          <Link
            to="/register"
            className="px-4 py-2 rounded-md border border-indigo-500 text-indigo-600 hover:bg-indigo-50"
          >
            Register
          </Link>
        </div>
      )}

      {user && (
        <div className="space-x-3">
          {user.role === 'Admin' && (
            <Link
              to="/admin"
              className="px-4 py-2 rounded-md bg-indigo-600 text-white hover:bg-indigo-700"
            >
              Go to Admin Dashboard
            </Link>
          )}
          {user.role === 'Student' && (
            <Link
              to="/student"
              className="px-4 py-2 rounded-md bg-indigo-600 text-white hover:bg-indigo-700"
            >
              Go to Student Dashboard
            </Link>
          )}
        </div>
      )}
    </div>
  );
};

export default HomePage;

