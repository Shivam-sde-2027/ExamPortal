import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axiosClient from '../api/axiosClient.js';

const StudentDashboard = () => {
  const [exams, setExams] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchExams = async () => {
    try {
      const res = await axiosClient.get('/exams');
      setExams(res.data.exams || []);
    } catch (err) {
      const msg = err?.response?.data?.message || 'Failed to load exams';
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchExams();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center py-10">
        <div className="animate-spin h-8 w-8 border-4 border-indigo-500 border-t-transparent rounded-full" />
      </div>
    );
  }

  return (
    <div>
      <div className="flex justify-between mb-4 items-center">
        <h1 className="text-2xl font-semibold">Student Dashboard</h1>
        <Link
          to="/student/results"
          className="text-sm px-3 py-2 rounded-md bg-gray-800 text-white hover:bg-black"
        >
          View Past Results
        </Link>
      </div>

      {error && <div className="mb-3 text-sm text-red-600">{error}</div>}

      {exams.length === 0 && !error && (
        <p className="text-gray-600">No exams available at the moment.</p>
      )}

      <div className="grid gap-4 md:grid-cols-2">
        {exams.map((exam) => (
          <div key={exam._id} className="bg-white rounded-lg shadow p-4 space-y-2">
            <h2 className="text-lg font-semibold">{exam.title}</h2>
            <p className="text-sm text-gray-600">{exam.description}</p>
            <p className="text-xs text-gray-500">Duration: {exam.durationMinutes} minutes</p>
            <Link
              to={`/student/exams/${exam._id}`}
              className="inline-block mt-2 px-3 py-2 text-sm rounded-md bg-indigo-600 text-white hover:bg-indigo-700"
            >
              Take Exam
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StudentDashboard;

