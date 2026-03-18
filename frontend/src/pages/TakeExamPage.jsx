import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axiosClient from '../api/axiosClient.js';

const TakeExamPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [exam, setExam] = useState(null);
  const [answers, setAnswers] = useState({});
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const fetchExam = async () => {
    try {
      const res = await axiosClient.get(`/exams/${id}`);
      setExam(res.data.exam);
    } catch (err) {
      const msg = err?.response?.data?.message || 'Failed to load exam';
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchExam();
  }, [id]);

  const handleOptionSelect = (questionId, optionIndex) => {
    setAnswers((prev) => ({ ...prev, [questionId]: optionIndex }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!exam) return;

    setSubmitting(true);
    setError('');

    const payload = {
      examId: exam._id,
      answers: Object.entries(answers).map(([questionId, selectedOptionIndex]) => ({
        questionId,
        selectedOptionIndex
      }))
    };

    try {
      await axiosClient.post('/results/submit', payload);
      navigate('/student/results');
    } catch (err) {
      const msg = err?.response?.data?.message || 'Failed to submit exam';
      setError(msg);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center py-10">
        <div className="animate-spin h-8 w-8 border-4 border-indigo-500 border-t-transparent rounded-full" />
      </div>
    );
  }

  if (!exam) {
    return <p className="text-red-600">{error || 'Exam not found.'}</p>;
  }

  return (
    <div>
      <h1 className="text-2xl font-semibold mb-2">{exam.title}</h1>
      <p className="text-sm text-gray-600 mb-4">{exam.description}</p>
      <p className="text-xs text-gray-500 mb-4">
        Duration: {exam.durationMinutes} minutes (timer logic can be added here later).
      </p>

      {error && <div className="mb-3 text-sm text-red-600">{error}</div>}

      <form className="space-y-4" onSubmit={handleSubmit}>
        {exam.questions.map((q, index) => (
          <div key={q._id} className="bg-white rounded-md p-4 shadow-sm space-y-2">
            <div className="font-medium">
              Q{index + 1}. {q.text}
            </div>
            <div className="space-y-1">
              {q.options.map((opt, oi) => (
                <label
                  key={oi}
                  className="flex items-center gap-2 text-sm cursor-pointer"
                >
                  <input
                    type="radio"
                    name={q._id}
                    checked={answers[q._id] === oi}
                    onChange={() => handleOptionSelect(q._id, oi)}
                    className="h-4 w-4"
                  />
                  <span>{opt}</span>
                </label>
              ))}
            </div>
          </div>
        ))}

        <button
          type="submit"
          disabled={submitting}
          className="px-4 py-2 rounded-md bg-indigo-600 text-white hover:bg-indigo-700 disabled:opacity-60"
        >
          {submitting ? 'Submitting...' : 'Submit Exam'}
        </button>
      </form>
    </div>
  );
};

export default TakeExamPage;

