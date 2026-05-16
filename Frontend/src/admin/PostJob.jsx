import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import axios from 'axios';
import { JOB_API_END_POINT, COMPANY_API_END_POINT } from '../utils/constant';
import Navbar from '../components/Navbar';
import toast from 'react-hot-toast';

const PostJob = () => {
  const { user } = useSelector(store => store.auth);
  const navigate = useNavigate();
  const [companies, setCompanies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [input, setInput] = useState({
    title: '', description: '', requirements: '', salary: '',
    location: '', jobType: 'Full-time', experienceLevel: 0,
    position: 1, companyId: '',
  });

  useEffect(() => {
    if (!user || user.role !== 'recruiter') { navigate('/'); return; }
    axios.get(`${COMPANY_API_END_POINT}/get`, { withCredentials: true })
      .then(res => { if (res.data.success) setCompanies(res.data.companies); })
      .catch(console.log);
  }, []);

  const changeHandler = (e) => setInput({ ...input, [e.target.name]: e.target.value });

  const submitHandler = async (e) => {
    e.preventDefault();
    if (!input.companyId) { toast.error('Pehle company select karein!'); return; }
    try {
      setLoading(true);
      const res = await axios.post(`${JOB_API_END_POINT}/post`, input, { withCredentials: true });
      if (res.data.success) {
        toast.success('Job post ho gayi! 🎉');
        navigate('/admin/dashboard');
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Job post nahi ho saki');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-950">
      <Navbar />
      <div className="max-w-3xl mx-auto px-4 py-10">
        <button onClick={() => navigate('/admin/dashboard')} className="flex items-center gap-2 text-gray-400 hover:text-white transition mb-8 text-sm group">
          <span className="group-hover:-translate-x-1 transition-transform">←</span> Dashboard
        </button>

        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-8">
          <div className="mb-8">
            <h1 className="text-white font-black text-3xl mb-2">New Job Post Karein</h1>
            <p className="text-gray-500">Job ki details fill karein aur publish karein</p>
          </div>

          <form onSubmit={submitHandler} className="space-y-5">
            {/* Company Select */}
            <div>
              <label className="block text-sm text-gray-400 font-medium mb-2">🏢 Company Select Karein *</label>
              {companies.length === 0 ? (
                <div className="bg-yellow-500/10 border border-yellow-500/25 rounded-xl p-4 text-yellow-400 text-sm">
                  ⚠️ Pehle company register karein. <button onClick={() => navigate('/admin/companies/register')} className="underline font-semibold">Register karein →</button>
                </div>
              ) : (
                <select name="companyId" value={input.companyId} onChange={changeHandler} required
                  className="w-full bg-gray-800 border border-gray-700 text-white rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-purple-500 transition">
                  <option value="">Company choose karein</option>
                  {companies.map(c => <option key={c._id} value={c._id}>{c.name}</option>)}
                </select>
              )}
            </div>

            {/* Title */}
            <div>
              <label className="block text-sm text-gray-400 font-medium mb-2">💼 Job Title *</label>
              <input name="title" value={input.title} onChange={changeHandler} required placeholder="e.g. Senior React Developer"
                className="w-full bg-gray-800 border border-gray-700 text-white rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-purple-500 transition placeholder-gray-600" />
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm text-gray-400 font-medium mb-2">📋 Job Description *</label>
              <textarea name="description" value={input.description} onChange={changeHandler} required rows={4}
                placeholder="Job ki responsibilities aur details likhein..."
                className="w-full bg-gray-800 border border-gray-700 text-white rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-purple-500 transition resize-none placeholder-gray-600" />
            </div>

            {/* Requirements */}
            <div>
              <label className="block text-sm text-gray-400 font-medium mb-2">✅ Required Skills (comma se alag karein) *</label>
              <input name="requirements" value={input.requirements} onChange={changeHandler} required
                placeholder="React, Node.js, MongoDB, REST APIs"
                className="w-full bg-gray-800 border border-gray-700 text-white rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-purple-500 transition placeholder-gray-600" />
            </div>

            {/* Salary + Location */}
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-gray-400 font-medium mb-2">💰 Salary (per month) *</label>
                <input name="salary" type="number" value={input.salary} onChange={changeHandler} required placeholder="e.g. 150000"
                  className="w-full bg-gray-800 border border-gray-700 text-white rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-purple-500 transition placeholder-gray-600" />
              </div>
              <div>
                <label className="block text-sm text-gray-400 font-medium mb-2">📍 Location *</label>
                <input name="location" value={input.location} onChange={changeHandler} required placeholder="e.g. Lahore, Remote"
                  className="w-full bg-gray-800 border border-gray-700 text-white rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-purple-500 transition placeholder-gray-600" />
              </div>
            </div>

            {/* Job Type + Experience + Position */}
            <div className="grid md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm text-gray-400 font-medium mb-2">💼 Job Type</label>
                <select name="jobType" value={input.jobType} onChange={changeHandler}
                  className="w-full bg-gray-800 border border-gray-700 text-white rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-purple-500 transition">
                  {['Full-time', 'Part-time', 'Remote', 'Hybrid', 'Contract', 'Internship'].map(t => <option key={t}>{t}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm text-gray-400 font-medium mb-2">🎯 Experience (years)</label>
                <input name="experienceLevel" type="number" value={input.experienceLevel} onChange={changeHandler} min="0"
                  className="w-full bg-gray-800 border border-gray-700 text-white rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-purple-500 transition" />
              </div>
              <div>
                <label className="block text-sm text-gray-400 font-medium mb-2">👥 Positions</label>
                <input name="position" type="number" value={input.position} onChange={changeHandler} min="1"
                  className="w-full bg-gray-800 border border-gray-700 text-white rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-purple-500 transition" />
              </div>
            </div>

            {/* Submit */}
            <div className="flex gap-3 pt-3">
              <button type="submit" disabled={loading || companies.length === 0}
                className="flex-1 bg-gradient-to-r from-purple-600 to-fuchsia-600 hover:from-purple-500 hover:to-fuchsia-500 disabled:opacity-50 text-white font-bold py-4 rounded-2xl transition shadow-lg shadow-purple-900/30 flex items-center justify-center gap-2">
                {loading ? <><div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />Post ho raha hai...</> : '🚀 Job Post Karein'}
              </button>
              <button type="button" onClick={() => navigate('/admin/dashboard')}
                className="bg-gray-800 hover:bg-gray-700 border border-gray-700 text-gray-300 font-semibold px-6 py-4 rounded-2xl transition">
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default PostJob;