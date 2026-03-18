import React, { useEffect, useState } from 'react';
import axiosClient from '../api/axiosClient.js';

const initialForm = {
  text: '',
  type: 'MCQ_SINGLE',
  options: ['', '', '', ''],
  correctOptionIndexes: [0],
  subject: '',
  topic: '',
  difficulty: 'Medium',
  bloomLevel: 'Understand',
  tags: '',
  marks: 1,
  negativeMarks: 0
};

const QuestionBankPage = () => {
  const [questions, setQuestions] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const fetchQuestions = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await axiosClient.get('/question-bank');
      setQuestions(res.data.questions || []);
    } catch (err) {
      const msg = err?.response?.data?.message || 'Failed to load questions';
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchQuestions();
  }, []);

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleOptionChange = (index, value) => {
    setForm((prev) => ({
      ...prev,
      options: prev.options.map((opt, i) => (i === index ? value : opt))
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    try {
      const payload = {
        ...form,
        difficulty: form.difficulty,
        bloomLevel: form.bloomLevel,
        tags: form.tags
          ? form.tags
              .split(',')
              .map((t) => t.trim())
              .filter(Boolean)
          : [],
        marks: Number(form.marks) || 1,
        negativeMarks: Number(form.negativeMarks) || 0
      };
      await axiosClient.post('/question-bank', payload);
      setSuccess('Question added to bank');
      setForm(initialForm);
      fetchQuestions();
    } catch (err) {
      const msg = err?.response?.data?.message || 'Failed to add question';
      setError(msg);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Question Bank</h1>
      </div>

      {error && <div className="text-sm text-red-600">{error}</div>}
      {success && <div className="text-sm text-green-600">{success}</div>}

      <div className="grid md:grid-cols-2 gap-6">
        <form className="bg-white p-4 rounded-lg shadow space-y-3" onSubmit={handleSubmit}>
          <h2 className="font-semibold mb-1">Add Question</h2>
          <div>
            <label className="block text-sm mb-1">Text</label>
            <textarea
              name="text"
              value={form.text}
              onChange={handleFormChange}
              className="w-full border rounded-md px-3 py-2"
              rows={3}
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm mb-1">Subject</label>
              <input
                name="subject"
                value={form.subject}
                onChange={handleFormChange}
                className="w-full border rounded-md px-3 py-2"
              />
            </div>
            <div>
              <label className="block text-sm mb-1">Topic</label>
              <input
                name="topic"
                value={form.topic}
                onChange={handleFormChange}
                className="w-full border rounded-md px-3 py-2"
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm mb-1">Difficulty</label>
              <select
                name="difficulty"
                value={form.difficulty}
                onChange={handleFormChange}
                className="w-full border rounded-md px-3 py-2 bg-white"
              >
                <option value="Easy">Easy</option>
                <option value="Medium">Medium</option>
                <option value="Hard">Hard</option>
              </select>
            </div>
            <div>
              <label className="block text-sm mb-1">Bloom Level</label>
              <select
                name="bloomLevel"
                value={form.bloomLevel}
                onChange={handleFormChange}
                className="w-full border rounded-md px-3 py-2 bg-white"
              >
                <option value="Remember">Remember</option>
                <option value="Understand">Understand</option>
                <option value="Apply">Apply</option>
                <option value="Analyze">Analyze</option>
                <option value="Evaluate">Evaluate</option>
                <option value="Create">Create</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block text-sm mb-1">Tags (comma separated)</label>
            <input
              name="tags"
              value={form.tags}
              onChange={handleFormChange}
              className="w-full border rounded-md px-3 py-2"
              placeholder="algebra, equations"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm mb-1">Marks</label>
              <input
                type="number"
                name="marks"
                min="1"
                value={form.marks}
                onChange={handleFormChange}
                className="w-full border rounded-md px-3 py-2"
              />
            </div>
            <div>
              <label className="block text-sm mb-1">Negative Marks</label>
              <input
                type="number"
                name="negativeMarks"
                min="0"
                value={form.negativeMarks}
                onChange={handleFormChange}
                className="w-full border rounded-md px-3 py-2"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm mb-1">Options (MCQ)</label>
            <div className="grid grid-cols-2 gap-3">
              {form.options.map((opt, i) => (
                <input
                  key={i}
                  value={opt}
                  onChange={(e) => handleOptionChange(i, e.target.value)}
                  className="w-full border rounded-md px-3 py-2"
                  placeholder={`Option ${i + 1}`}
                />
              ))}
            </div>
          </div>

          <button
            type="submit"
            className="mt-2 px-4 py-2 rounded-md bg-indigo-600 text-white hover:bg-indigo-700"
          >
            Save Question
          </button>
        </form>

        <div className="bg-white p-4 rounded-lg shadow">
          <div className="flex justify-between items-center mb-3">
            <h2 className="font-semibold">Existing Questions</h2>
            <button
              onClick={fetchQuestions}
              className="text-xs px-3 py-1 rounded-md border border-gray-300 hover:bg-gray-50"
            >
              Refresh
            </button>
          </div>
          {loading ? (
            <div className="flex justify-center py-6">
              <div className="animate-spin h-6 w-6 border-4 border-indigo-500 border-t-transparent rounded-full" />
            </div>
          ) : (
            <div className="space-y-2 max-h-[500px] overflow-y-auto">
              {questions.map((q) => (
                <div key={q._id} className="border rounded-md p-3 text-sm">
                  <div className="font-medium mb-1">{q.text}</div>
                  <div className="text-xs text-gray-600 mb-1">
                    {q.subject} • {q.topic} • {q.difficulty} • {q.bloomLevel}
                  </div>
                  {Array.isArray(q.tags) && q.tags.length > 0 && (
                    <div className="flex flex-wrap gap-1 text-[11px]">
                      {q.tags.map((t) => (
                        <span
                          key={t}
                          className="px-2 py-0.5 rounded-full bg-gray-100 text-gray-700"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              {questions.length === 0 && (
                <p className="text-sm text-gray-600">No questions in the bank yet.</p>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default QuestionBankPage;

