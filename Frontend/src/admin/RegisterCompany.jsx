import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import axios from 'axios';
import { COMPANY_API_END_POINT } from '../utils/constant';
import Navbar from '../components/Navbar';
import toast from 'react-hot-toast';

const RegisterCompany = () => {
  const { user } = useSelector(store => store.auth);
  const navigate = useNavigate();
  const [companyName, setCompanyName] = useState('');
  const [loading, setLoading] = useState(false);

  if (!user || user.role !== 'recruiter') { navigate('/'); return null; }

  const submitHandler = async (e) => {
    e.preventDefault();
    if (!companyName.trim()) { toast.error('Company name likhein!'); return; }
    try {
      setLoading(true);
      const res = await axios.post(`${COMPANY_API_END_POINT}/register`, { companyName }, { withCredentials: true });
      if (res.data.success) {
        toast.success('Company register ho gayi! 🎉');
        navigate(`/admin/companies/${res.data.company._id}`);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Register nahi ho saki');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-950">
      <Navbar />
      <div className="max-w-lg mx-auto px-4 py-20">
        <button onClick={() => navigate('/admin/dashboard')} className="flex items-center gap-2 text-gray-400 hover:text-white transition mb-8 text-sm group">
          <span className="group-hover:-translate-x-1 transition-transform">←</span> Dashboard
        </button>

        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-8">
          <div className="text-center mb-8">
            <div className="text-5xl mb-4">🏢</div>
            <h1 className="text-white font-black text-2xl mb-2">Company Register Karein</h1>
            <p className="text-gray-500 text-sm">Apni company ka naam likhein — baad mein details add kar sakte hain</p>
          </div>

          <form onSubmit={submitHandler} className="space-y-5">
            <div>
              <label className="block text-sm text-gray-400 font-medium mb-2">Company Name *</label>
              <input
                type="text"
                value={companyName}
                onChange={e => setCompanyName(e.target.value)}
                placeholder="e.g. Systems Limited"
                className="w-full bg-gray-800 border border-gray-700 text-white rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-purple-500 transition placeholder-gray-600"
              />
            </div>
            <button type="submit" disabled={loading}
              className="w-full bg-gradient-to-r from-purple-600 to-fuchsia-600 hover:from-purple-500 hover:to-fuchsia-500 disabled:opacity-50 text-white font-bold py-4 rounded-2xl transition shadow-lg flex items-center justify-center gap-2">
              {loading ? <><div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />Register ho raha hai...</> : '🏢 Register Karein'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default RegisterCompany;