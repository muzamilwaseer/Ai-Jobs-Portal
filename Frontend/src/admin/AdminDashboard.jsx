import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import axios from 'axios';
import { JOB_API_END_POINT, COMPANY_API_END_POINT } from '../utils/constant';
import Navbar from '../components/Navbar';

const AdminDashboard = () => {
  const { user } = useSelector(store => store.auth);
  const navigate = useNavigate();
  const [jobs, setJobs] = useState([]);
  const [companies, setCompanies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('jobs');

  useEffect(() => {
    if (!user || user.role !== 'recruiter') { navigate('/'); return; }
    const fetchData = async () => {
      try {
        setLoading(true);
        const [jobsRes, companiesRes] = await Promise.all([
          axios.get(`${JOB_API_END_POINT}/getadminjobs`, { withCredentials: true }),
          axios.get(`${COMPANY_API_END_POINT}/get`, { withCredentials: true }),
        ]);
        if (jobsRes.data.success) setJobs(jobsRes.data.jobs);
        if (companiesRes.data.success) setCompanies(companiesRes.data.companies);
      } catch (e) { console.log(e); }
      finally { setLoading(false); }
    };
    fetchData();
  }, []);

  if (!user || user.role !== 'recruiter') return null;

  return (
    <div className="min-h-screen bg-gray-950">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 py-10">
        <div className="flex items-center justify-between mb-8 flex-wrap gap-4">
          <div>
            <h1 className="text-white font-black text-3xl">Admin Dashboard</h1>
            <p className="text-gray-500 text-sm mt-1">Welcome, {user.fullname}!</p>
          </div>
          <div className="flex gap-3">
            <Link to="/admin/companies/register" className="bg-gray-800 hover:bg-gray-700 border border-gray-700 text-white font-semibold px-5 py-2.5 rounded-xl transition text-sm">🏢 Company Add</Link>
            <Link to="/admin/jobs/post" className="bg-gradient-to-r from-purple-600 to-fuchsia-600 hover:from-purple-500 hover:to-fuchsia-500 text-white font-semibold px-5 py-2.5 rounded-xl transition text-sm shadow-lg shadow-purple-900/30">➕ Job Post</Link>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            { icon: '💼', label: 'Total Jobs', value: jobs.length, color: 'text-purple-400' },
            { icon: '🏢', label: 'Companies', value: companies.length, color: 'text-blue-400' },
            { icon: '📋', label: 'Applications', value: jobs.reduce((acc, j) => acc + (j.applications?.length || 0), 0), color: 'text-green-400' },
            { icon: '👁️', label: 'Active Jobs', value: jobs.length, color: 'text-yellow-400' },
          ].map((s, i) => (
            <div key={i} className="bg-gray-900 border border-gray-800 rounded-2xl p-5">
              <div className="text-2xl mb-2">{s.icon}</div>
              <div className={`text-3xl font-black ${s.color}`}>{s.value}</div>
              <div className="text-gray-500 text-xs mt-1">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6">
          {[['jobs', '💼 My Jobs'], ['companies', '🏢 My Companies']].map(([tab, label]) => (
            <button key={tab} onClick={() => setActiveTab(tab)}
              className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition ${activeTab === tab ? 'bg-purple-600 text-white' : 'bg-gray-800 text-gray-400 hover:bg-gray-700 border border-gray-700'}`}>
              {label}
            </button>
          ))}
        </div>

        {activeTab === 'jobs' && (
          <div className="bg-gray-900 border border-gray-800 rounded-2xl overflow-hidden">
            {loading ? <div className="p-8 text-center text-gray-500">Loading...</div>
              : jobs.length === 0 ? (
                <div className="p-12 text-center">
                  <div className="text-5xl mb-4">💼</div>
                  <h3 className="text-white font-bold text-lg mb-2">Koi job post nahi ki</h3>
                  <p className="text-gray-500 text-sm mb-5">Apni pehli job post karein!</p>
                  <Link to="/admin/jobs/post" className="bg-purple-600 hover:bg-purple-500 text-white font-semibold px-6 py-3 rounded-xl transition text-sm inline-block">Job Post Karein →</Link>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="border-b border-gray-800">
                      <tr>{['Job Title', 'Company', 'Location', 'Applications', 'Posted', 'Actions'].map(h => (
                        <th key={h} className="px-5 py-4 text-left text-gray-500 text-xs font-semibold uppercase tracking-wider">{h}</th>
                      ))}</tr>
                    </thead>
                    <tbody className="divide-y divide-gray-800/50">
                      {jobs.map((job, i) => (
                        <tr key={i} className="hover:bg-gray-800/30 transition">
                          <td className="px-5 py-4"><p className="text-white font-semibold text-sm">{job.title}</p><p className="text-gray-500 text-xs mt-0.5">{job.jobType}</p></td>
                          <td className="px-5 py-4 text-gray-400 text-sm">{job.company?.name}</td>
                          <td className="px-5 py-4 text-gray-400 text-sm">📍 {job.location}</td>
                          <td className="px-5 py-4"><span className="bg-purple-500/10 text-purple-400 border border-purple-500/20 text-xs px-2.5 py-1 rounded-full font-medium">{job.applications?.length || 0} applicants</span></td>
                          <td className="px-5 py-4 text-gray-500 text-xs">{new Date(job.createdAt).toLocaleDateString()}</td>
                          <td className="px-5 py-4"><Link to={`/admin/jobs/${job._id}/applicants`} className="text-purple-400 hover:text-purple-300 text-xs font-medium">Applicants →</Link></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
          </div>
        )}

        {activeTab === 'companies' && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {loading ? <div className="col-span-3 p-8 text-center text-gray-500">Loading...</div>
              : companies.length === 0 ? (
                <div className="col-span-3 bg-gray-900 border border-gray-800 rounded-2xl p-12 text-center">
                  <div className="text-5xl mb-4">🏢</div>
                  <h3 className="text-white font-bold text-lg mb-2">Koi company register nahi</h3>
                  <Link to="/admin/companies/register" className="bg-purple-600 hover:bg-purple-500 text-white font-semibold px-6 py-3 rounded-xl transition text-sm inline-block mt-4">Company Register →</Link>
                </div>
              ) : companies.map((c, i) => (
                <div key={i} className="bg-gray-900 border border-gray-800 hover:border-purple-500/40 rounded-2xl p-5 transition-all">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-12 h-12 bg-gray-800 border border-gray-700 rounded-xl flex items-center justify-center">
                      {c.logo ? <img src={c.logo} alt={c.name} className="w-full h-full object-cover rounded-xl" /> : <span className="text-xl">🏢</span>}
                    </div>
                    <div><h3 className="text-white font-bold text-sm">{c.name}</h3>{c.location && <p className="text-gray-500 text-xs">📍 {c.location}</p>}</div>
                  </div>
                  {c.description && <p className="text-gray-500 text-xs leading-relaxed mb-3 line-clamp-2">{c.description}</p>}
                  <Link to={`/admin/companies/${c._id}`} className="text-purple-400 hover:text-purple-300 text-xs font-medium">Edit →</Link>
                </div>
              ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;