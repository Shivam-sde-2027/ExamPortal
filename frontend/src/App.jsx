import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import HomePage from './pages/HomePage.jsx';
import LoginPage from './pages/LoginPage.jsx';
import RegisterPage from './pages/RegisterPage.jsx';
import AdminDashboard from './pages/AdminDashboard.jsx';
import QuestionBankPage from './pages/QuestionBankPage.jsx';
import StudentDashboard from './pages/StudentDashboard.jsx';
import TakeExamPage from './pages/TakeExamPage.jsx';
import ResultsPage from './pages/ResultsPage.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import AdminRoute from './components/AdminRoute.jsx';
import StudentRoute from './components/StudentRoute.jsx';

const App = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 container mx-auto px-4 py-6">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />

          <Route
            path="/admin"
            element={
              <ProtectedRoute>
                <AdminRoute>
                  <AdminDashboard />
                </AdminRoute>
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin/questions"
            element={
              <ProtectedRoute>
                <AdminRoute>
                  <QuestionBankPage />
                </AdminRoute>
              </ProtectedRoute>
            }
          />

          <Route
            path="/student"
            element={
              <ProtectedRoute>
                <StudentRoute>
                  <StudentDashboard />
                </StudentRoute>
              </ProtectedRoute>
            }
          />

          <Route
            path="/student/exams/:id"
            element={
              <ProtectedRoute>
                <StudentRoute>
                  <TakeExamPage />
                </StudentRoute>
              </ProtectedRoute>
            }
          />

          <Route
            path="/student/results"
            element={
              <ProtectedRoute>
                <StudentRoute>
                  <ResultsPage />
                </StudentRoute>
              </ProtectedRoute>
            }
          />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
  );
};

export default App;

