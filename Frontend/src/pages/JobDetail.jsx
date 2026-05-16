import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import axios from 'axios';
import { JOB_API_END_POINT, APPLICATION_API_END_POINT } from '../utils/constant';
import Navbar from '../components/Navbar';
import toast from 'react-hot-toast';

const JobDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useSelector(store => store.auth);

  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [applying, setApplying] = useState(false);
  const [applied, setApplied] = useState(false);

  useEffect(() => {
    const fetchJob = async () => {
      try {
        setLoading(true);
        const res = await axios.get(`${JOB_API_END_POINT}/get/${id}`, {
          withCredentials: true
        });
        if (res.data.success) {
          setJob(res.data.job);
          // Check if already applied
          if (user && res.data.job.applications?.some(app => app.applicant === user._id || app === user._id)) {
            setApplied(true);
          }
        }
      } catch (error) {
        toast.error('Job load nahi hui');
        navigate('/jobs');
      } finally {
        setLoading(false);
      }
    };
    fetchJob();
  }, [id]);

  const applyHandler = async () => {
    if (!user) {
      toast.error('Pehle login karein!');
      navigate('/login');
      return;
    }
    try {
      setApplying(true);
      const res = await axios.get(`${APPLICATION_API_END_POINT}/apply/${id}`, {
        withCredentials: true
      });
      if (res.data.success) {
        setApplied(true);
        toast.success('Successfully apply ho gaya! 🎉');
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Apply nahi ho saka');
    } finally {
      setApplying(false);
    }
  };

  const daysAgo = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diff = Math.floor((now - date) / (1000 * 60 * 60 * 24));
    if (diff === 0) return 'Aaj posted';
    if (diff === 1) return '1 din pehle';
    return `${diff} din pehle`;
  };

  // Loading skeleton
  if (loading) {
    return (
      <div className="min-h-screen bg-gray-950">
        <Navbar />
        <div className="max-w-5xl mx-auto px-4 py-10">
          <div className="animate-pulse space-y-4">
            <div className="h-8 bg-gray-800 rounded-xl w-1/2" />
            <div className="h-4 bg-gray-800 rounded w-1/3" />
            <div className="h-48 bg-gray-800 rounded-2xl mt-6" />
          </div>
        </div>
      </div>
    );
  }

  if (!job) return null;

  return (
    <div className="min-h-screen bg-gray-950">
      <Navbar />

      {/* Background effects */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-purple-700 opacity-[0.05] rounded-full blur-[100px]" />
      </div>

      <div className="relative max-w-5xl mx-auto px-4 py-10">
        {/* Back button */}
        <button
          onClick={() => navigate('/jobs')}
          className="flex items-center gap-2 text-gray-400 hover:text-white transition mb-8 group"
        >
          <span className="group-hover:-translate-x-1 transition-transform">←</span>
          <span className="text-sm">Wapis Jobs</span>
        </button>

        <div className="grid lg:grid-cols-3 gap-6">

          {/* ── LEFT: Main Content ── */}
          <div className="lg:col-span-2 space-y-6">

            {/* Job Header Card */}
            <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6">
              <div className="flex items-start gap-4 mb-6">
                {/* Logo */}
                <div className="w-16 h-16 bg-gray-800 border border-gray-700 rounded-2xl flex items-center justify-center overflow-hidden flex-shrink-0">
                  {job.company?.logo ? (
                    <img src={job.company.logo} alt={job.company.name} className="w-full h-full object-cover" />
                  ) : (
                    <span className="text-3xl">🏢</span>
                  )}
                </div>

                <div className="flex-1 min-w-0">
                  <h1 className="text-white font-black text-2xl mb-1 leading-tight">{job.title}</h1>
                  <p className="text-purple-400 font-semibold">{job.company?.name}</p>
                  <p className="text-gray-500 text-sm mt-1">{daysAgo(job.createdAt)}</p>
                </div>

                {/* Type badge */}
                <span className={`text-xs px-3 py-1.5 rounded-full font-semibold flex-shrink-0 ${
                  job.jobType === 'Remote' ? 'bg-green-500/15 text-green-400 border border-green-500/25' :
                  job.jobType === 'Hybrid' ? 'bg-blue-500/15 text-blue-400 border border-blue-500/25' :
                  'bg-purple-500/15 text-purple-400 border border-purple-500/25'
                }`}>
                  {job.jobType}
                </span>
              </div>

              {/* Quick info pills */}
              <div className="flex flex-wrap gap-3">
                {job.location && (
                  <div className="flex items-center gap-2 bg-gray-800 border border-gray-700 rounded-xl px-3 py-2">
                    <span className="text-sm">📍</span>
                    <span className="text-gray-300 text-sm">{job.location}</span>
                  </div>
                )}
                {job.salary && (
                  <div className="flex items-center gap-2 bg-gray-800 border border-gray-700 rounded-xl px-3 py-2">
                    <span className="text-sm">💰</span>
                    <span className="text-gray-300 text-sm">{job.salary.toLocaleString()} / month</span>
                  </div>
                )}
                {job.experienceLevel !== undefined && (
                  <div className="flex items-center gap-2 bg-gray-800 border border-gray-700 rounded-xl px-3 py-2">
                    <span className="text-sm">🎯</span>
                    <span className="text-gray-300 text-sm">{job.experienceLevel}+ years</span>
                  </div>
                )}
                {job.position && (
                  <div className="flex items-center gap-2 bg-gray-800 border border-gray-700 rounded-xl px-3 py-2">
                    <span className="text-sm">👥</span>
                    <span className="text-gray-300 text-sm">{job.position} positions</span>
                  </div>
                )}
              </div>
            </div>

            {/* Description */}
            <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6">
              <h2 className="text-white font-bold text-lg mb-4 flex items-center gap-2">
                <span>📋</span> Job Description
              </h2>
              <p className="text-gray-400 text-sm leading-relaxed whitespace-pre-line">
                {job.description}
              </p>
            </div>

            {/* Requirements */}
            {job.requirements && job.requirements.length > 0 && (
              <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6">
                <h2 className="text-white font-bold text-lg mb-4 flex items-center gap-2">
                  <span>✅</span> Required Skills
                </h2>
                <div className="flex flex-wrap gap-2">
                  {job.requirements.map((req, i) => (
                    <span key={i} className="bg-purple-500/10 border border-purple-500/25 text-purple-300 text-sm px-4 py-2 rounded-xl font-medium">
                      {req}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* About Company */}
            {job.company && (
              <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6">
                <h2 className="text-white font-bold text-lg mb-4 flex items-center gap-2">
                  <span>🏢</span> Company ke Baare Mein
                </h2>
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-14 h-14 bg-gray-800 border border-gray-700 rounded-xl flex items-center justify-center overflow-hidden">
                    {job.company?.logo ? (
                      <img src={job.company.logo} alt={job.company.name} className="w-full h-full object-cover" />
                    ) : (
                      <span className="text-2xl">🏢</span>
                    )}
                  </div>
                  <div>
                    <h3 className="text-white font-bold">{job.company.name}</h3>
                    {job.company.location && <p className="text-gray-500 text-sm">📍 {job.company.location}</p>}
                  </div>
                </div>
                {job.company.description && (
                  <p className="text-gray-400 text-sm leading-relaxed">{job.company.description}</p>
                )}
                {job.company.website && (
                  <a href={job.company.website} target="_blank" rel="noreferrer"
                    className="inline-flex items-center gap-2 mt-4 text-purple-400 hover:text-purple-300 text-sm font-medium transition">
                    🌐 Website visit karein →
                  </a>
                )}
              </div>
            )}
          </div>

          {/* ── RIGHT: Apply Sidebar ── */}
          <div className="space-y-4">

            {/* Apply Card */}
            <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 sticky top-24">
              <div className="text-center mb-6">
                <div className="text-4xl mb-3">🚀</div>
                <h3 className="text-white font-bold text-lg mb-1">Ready to Apply?</h3>
                <p className="text-gray-500 text-sm">
                  {job.applications?.length || 0} logo ne apply kiya hai
                </p>
              </div>

              {/* Apply button */}
              {applied ? (
                <div className="w-full bg-green-500/10 border border-green-500/25 text-green-400 font-semibold py-4 rounded-2xl text-center text-sm">
                  ✅ Apply Ho Gaya!
                </div>
              ) : (
                <button
                  onClick={applyHandler}
                  disabled={applying}
                  className="w-full bg-gradient-to-r from-purple-600 to-fuchsia-600 hover:from-purple-500 hover:to-fuchsia-500 disabled:opacity-50 text-white font-bold py-4 rounded-2xl transition-all duration-200 shadow-lg shadow-purple-900/40 flex items-center justify-center gap-2"
                >
                  {applying ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Apply ho raha hai...
                    </>
                  ) : (
                    '⚡ Abhi Apply Karein'
                  )}
                </button>
              )}

              {!user && (
                <p className="text-center text-gray-500 text-xs mt-3">
                  Apply karne ke liye{' '}
                  <button onClick={() => navigate('/login')} className="text-purple-400 hover:text-purple-300 font-medium">
                    login karein
                  </button>
                </p>
              )}

              {/* Job summary */}
              <div className="mt-6 space-y-3 pt-6 border-t border-gray-800">
                <h4 className="text-gray-400 text-xs font-semibold uppercase tracking-wider">Job Summary</h4>
                {[
                  { icon: '📅', label: 'Posted', value: daysAgo(job.createdAt) },
                  { icon: '💼', label: 'Type', value: job.jobType },
                  { icon: '📍', label: 'Location', value: job.location },
                  { icon: '💰', label: 'Salary', value: job.salary ? `${job.salary.toLocaleString()}/mo` : 'Negotiable' },
                  { icon: '🎯', label: 'Experience', value: job.experienceLevel !== undefined ? `${job.experienceLevel}+ years` : 'Any' },
                  { icon: '👥', label: 'Openings', value: job.position || 1 },
                ].map((item, i) => (
                  <div key={i} className="flex items-center justify-between">
                    <span className="text-gray-500 text-xs flex items-center gap-1.5">
                      <span>{item.icon}</span> {item.label}
                    </span>
                    <span className="text-gray-300 text-xs font-medium">{item.value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Share card */}
            <div className="bg-gray-900 border border-gray-800 rounded-2xl p-5">
              <h4 className="text-white font-semibold text-sm mb-3">🔗 Share karein</h4>
              <div className="flex gap-2">
                {['📘 Facebook', '🐦 Twitter', '💼 LinkedIn'].map((s, i) => (
                  <button key={i} className="flex-1 bg-gray-800 hover:bg-gray-700 border border-gray-700 text-gray-400 text-xs py-2 rounded-xl transition">
                    {s}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default JobDetail;