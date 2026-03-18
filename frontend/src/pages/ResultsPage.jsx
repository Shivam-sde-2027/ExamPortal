import React, { useEffect, useState } from 'react';
import axiosClient from '../api/axiosClient.js';

const ResultsPage = () => {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchResults = async () => {
    try {
      const res = await axiosClient.get('/results/my');
      setResults(res.data.results || []);
    } catch (err) {
      const msg = err?.response?.data?.message || 'Failed to load results';
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchResults();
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
      <h1 className="text-2xl font-semibold mb-4">My Exam Results</h1>

      {error && <div className="mb-3 text-sm text-red-600">{error}</div>}

      {results.length === 0 && !error && (
        <p className="text-gray-600">You have not completed any exams yet.</p>
      )}

      <div className="space-y-3">
        {results.map((r) => (
          <div key={r._id} className="bg-white rounded-md shadow p-4 flex justify-between">
            <div>
              <h2 className="font-semibold">{r.exam?.title}</h2>
              <p className="text-xs text-gray-500">
                {new Date(r.completedAt || r.createdAt).toLocaleString()}
              </p>
            </div>
            <div className="text-right">
              <div className="font-semibold">
                Score: {r.score} / {r.totalMarks}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ResultsPage;

