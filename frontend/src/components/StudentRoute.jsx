import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

const StudentRoute = ({ children }) => {
  const { user } = useAuth();

  if (!user || user.role !== 'Student') {
    return <Navigate to="/" replace />;
  }

  return children;
};

export default StudentRoute;

