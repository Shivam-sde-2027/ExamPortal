import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import axiosClient from '../api/axiosClient.js';

const emptyQuestion = {
  text: '',
  options: ['', '', '', ''],
  correctOptionIndex: 0,
  marks: 1,
  negativeMarks: 0
};

const AdminDashboard = () => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [durationMinutes, setDurationMinutes] = useState(60);
  const [startTime, setStartTime] = useState('');
  const [endTime, setEndTime] = useState('');
  const [maxAttemptsPerStudent, setMaxAttemptsPerStudent] = useState(1);
  const [shuffleQuestions, setShuffleQuestions] = useState(true);
  const [shuffleOptions, setShuffleOptions] = useState(true);
  const [questions, setQuestions] = useState([emptyQuestion]);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleQuestionChange = (index, field, value) => {
    setQuestions((prev) =>
      prev.map((q, i) => (i === index ? { ...q, [field]: value } : q))
    );
  };

  const handleOptionChange = (qIndex, optIndex, value) => {
    setQuestions((prev) =>
      prev.map((q, i) =>
        i === qIndex
          ? { ...q, options: q.options.map((opt, oi) => (oi === optIndex ? value : opt)) }
          : q
      )
    );
  };

  const addQuestion = () => {
    setQuestions((prev) => [...prev, { ...emptyQuestion }]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('');
    try {
          const payload = {
            title,
            description,
            durationMinutes: Number(durationMinutes),
            startTime: startTime ? new Date(startTime).toISOString() : undefined,
            endTime: endTime ? new Date(endTime).toISOString() : undefined,
            maxAttemptsPerStudent: Number(maxAttemptsPerStudent) || 1,
            shuffleQuestions,
            shuffleOptions,
            questions: questions.map((q) => ({
              text: q.text,
              type: 'MCQ_SINGLE',
              options: q.options,
              correctOptionIndex: q.correctOptionIndex,
              marks: q.marks,
              negativeMarks: q.negativeMarks
            }))
          };
      await axiosClient.post('/exams', payload);
      setMessage('Exam created successfully');
      setTitle('');
      setDescription('');
      setDurationMinutes(60);
      setQuestions([emptyQuestion]);
    } catch (err) {
      const msg = err?.response?.data?.message || 'Failed to create exam';
      setError(msg);
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-2xl font-semibold">Admin Dashboard</h1>
        <Link
          to="/admin/questions"
          className="text-sm px-3 py-2 rounded-md border border-indigo-500 text-indigo-600 hover:bg-indigo-50"
        >
          Manage Question Bank
        </Link>
      </div>
      <p className="text-sm text-gray-600 mb-4">
        Create a new exam by specifying its title, description, duration, and questions.
      </p>

      {message && <div className="mb-3 text-sm text-green-600">{message}</div>}
      {error && <div className="mb-3 text-sm text-red-600">{error}</div>}

      <form className="space-y-4" onSubmit={handleSubmit}>
        <div>
          <label className="block text-sm mb-1">Title</label>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full border rounded-md px-3 py-2"
          />
        </div>

        <div>
          <label className="block text-sm mb-1">Description</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full border rounded-md px-3 py-2"
          />
        </div>

        <div>
          <label className="block text-sm mb-1">Duration (minutes)</label>
          <input
            type="number"
            min="1"
            value={durationMinutes}
            onChange={(e) => setDurationMinutes(e.target.value)}
            className="w-full border rounded-md px-3 py-2"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm mb-1">Start Time (optional)</label>
            <input
              type="datetime-local"
              value={startTime}
              onChange={(e) => setStartTime(e.target.value)}
              className="w-full border rounded-md px-3 py-2"
            />
          </div>
          <div>
            <label className="block text-sm mb-1">End Time (optional)</label>
            <input
              type="datetime-local"
              value={endTime}
              onChange={(e) => setEndTime(e.target.value)}
              className="w-full border rounded-md px-3 py-2"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm mb-1">Max Attempts per Student</label>
            <input
              type="number"
              min="1"
              value={maxAttemptsPerStudent}
              onChange={(e) => setMaxAttemptsPerStudent(e.target.value)}
              className="w-full border rounded-md px-3 py-2"
            />
          </div>
          <div className="flex items-center gap-2 mt-6">
            <input
              id="shuffleQuestions"
              type="checkbox"
              checked={shuffleQuestions}
              onChange={(e) => setShuffleQuestions(e.target.checked)}
              className="h-4 w-4"
            />
            <label htmlFor="shuffleQuestions" className="text-sm">
              Shuffle questions
            </label>
          </div>
          <div className="flex items-center gap-2 mt-6">
            <input
              id="shuffleOptions"
              type="checkbox"
              checked={shuffleOptions}
              onChange={(e) => setShuffleOptions(e.target.checked)}
              className="h-4 w-4"
            />
            <label htmlFor="shuffleOptions" className="text-sm">
              Shuffle options
            </label>
          </div>
        </div>

        <div className="space-y-4">
          <h2 className="text-lg font-semibold">Questions</h2>
          {questions.map((q, qi) => (
            <div key={qi} className="border rounded-md p-4 space-y-3 bg-gray-50">
              <div className="flex justify-between items-center">
                <span className="font-medium">Question {qi + 1}</span>
              </div>
              <div>
                <label className="block text-sm mb-1">Question Text</label>
                <input
                  value={q.text}
                  onChange={(e) => handleQuestionChange(qi, 'text', e.target.value)}
                  className="w-full border rounded-md px-3 py-2"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                {q.options.map((opt, oi) => (
                  <div key={oi}>
                    <label className="block text-xs mb-1">Option {oi + 1}</label>
                    <input
                      value={opt}
                      onChange={(e) => handleOptionChange(qi, oi, e.target.value)}
                      className="w-full border rounded-md px-3 py-2"
                    />
                  </div>
                ))}
              </div>
              <div className="flex gap-4">
                <div>
                  <label className="block text-sm mb-1">Correct Option Index (0-3)</label>
                  <input
                    type="number"
                    min="0"
                    max="3"
                    value={q.correctOptionIndex}
                    onChange={(e) =>
                      handleQuestionChange(qi, 'correctOptionIndex', Number(e.target.value))
                    }
                    className="w-full border rounded-md px-3 py-2"
                  />
                </div>
                <div>
                  <label className="block text-sm mb-1">Marks</label>
                  <input
                    type="number"
                    min="1"
                    value={q.marks}
                    onChange={(e) => handleQuestionChange(qi, 'marks', Number(e.target.value))}
                    className="w-full border rounded-md px-3 py-2"
                  />
                </div>
                <div>
                  <label className="block text-sm mb-1">Negative Marks</label>
                  <input
                    type="number"
                    min="0"
                    value={q.negativeMarks}
                    onChange={(e) =>
                      handleQuestionChange(qi, 'negativeMarks', Number(e.target.value))
                    }
                    className="w-full border rounded-md px-3 py-2"
                  />
                </div>
              </div>
            </div>
          ))}
          <button
            type="button"
            onClick={addQuestion}
            className="px-3 py-2 rounded-md border border-dashed border-indigo-500 text-indigo-600 text-sm"
          >
            + Add Question
          </button>
        </div>

        <button
          type="submit"
          className="px-4 py-2 rounded-md bg-indigo-600 text-white hover:bg-indigo-700"
        >
          Create Exam
        </button>
      </form>
    </div>
  );
};

export default AdminDashboard;

