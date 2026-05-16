import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import axios from 'axios';
import { setAllJobs, setSearchQuery } from '../redux/jobSlice';
import { JOB_API_END_POINT } from '../utils/constant';
import Navbar from '../components/Navbar';

const Jobs = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { allJobs, searchQuery } = useSelector(store => store.job);

  const [loading, setLoading] = useState(false);
  const [localSearch, setLocalSearch] = useState(searchQuery || '');
  const [filters, setFilters] = useState({
    location: '',
    jobType: '',
    salary: '',
    experience: '',
  });
  const [sortBy, setSortBy] = useState('latest');
  const [showFilters, setShowFilters] = useState(false);

  // Fetch jobs
  useEffect(() => {
    const fetchJobs = async () => {
      try {
        setLoading(true);
        const res = await axios.get(`${JOB_API_END_POINT}/get?keyword=${searchQuery}`, {
          withCredentials: true
        });
        if (res.data.success) {
          dispatch(setAllJobs(res.data.jobs));
        }
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };
    fetchJobs();
  }, [searchQuery]);

  const searchHandler = () => {
    dispatch(setSearchQuery(localSearch));
  };

  const clearFilters = () => {
    setFilters({ location: '', jobType: '', salary: '', experience: '' });
    setLocalSearch('');
    dispatch(setSearchQuery(''));
  };

  // Filter jobs client-side
  const filteredJobs = allJobs.filter(job => {
    if (filters.location && !job.location?.toLowerCase().includes(filters.location.toLowerCase())) return false;
    if (filters.jobType && job.jobType !== filters.jobType) return false;
    return true;
  });

  const activeFilterCount = Object.values(filters).filter(v => v !== '').length;

  return (
    <div className="min-h-screen bg-gray-950">
      <Navbar />

      {/* ── TOP SEARCH BAR ── */}
      <div className="border-b border-gray-800/60 bg-gray-900/30 backdrop-blur sticky top-16 z-40">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center gap-3 flex-wrap">
            {/* Search input */}
            <div className="flex-1 min-w-[200px] flex items-center gap-2 bg-gray-900 border border-gray-700 rounded-xl px-4 py-2.5 focus-within:border-purple-500/60 transition-all">
              <svg className="w-4 h-4 text-gray-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input
                type="text"
                value={localSearch}
                onChange={e => setLocalSearch(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && searchHandler()}
                placeholder="Job title, skills, company..."
                className="flex-1 bg-transparent text-white placeholder-gray-500 focus:outline-none text-sm"
              />
              {localSearch && (
                <button onClick={() => { setLocalSearch(''); dispatch(setSearchQuery('')); }} className="text-gray-500 hover:text-white transition">✕</button>
              )}
            </div>

            {/* Search btn */}
            <button
              onClick={searchHandler}
              className="bg-purple-600 hover:bg-purple-500 text-white font-semibold px-5 py-2.5 rounded-xl text-sm transition whitespace-nowrap"
            >
              Search
            </button>

            {/* Filter toggle */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl border text-sm font-medium transition ${showFilters ? 'bg-purple-600 border-purple-500 text-white' : 'bg-gray-800 border-gray-700 text-gray-300 hover:border-gray-600'}`}
            >
              <span>⚙️</span>
              Filters
              {activeFilterCount > 0 && (
                <span className="bg-purple-400 text-black text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                  {activeFilterCount}
                </span>
              )}
            </button>

            {/* Sort */}
            <select
              value={sortBy}
              onChange={e => setSortBy(e.target.value)}
              className="bg-gray-800 border border-gray-700 text-gray-300 text-sm rounded-xl px-4 py-2.5 focus:outline-none focus:border-purple-500 cursor-pointer"
            >
              <option value="latest">Latest First</option>
              <option value="salary">Highest Salary</option>
              <option value="relevant">Most Relevant</option>
            </select>
          </div>

          {/* Filter panel */}
          {showFilters && (
            <div className="mt-4 pt-4 border-t border-gray-800 grid grid-cols-2 md:grid-cols-4 gap-3">
              {/* Location */}
              <div>
                <label className="block text-xs text-gray-500 mb-1.5 font-medium">📍 Location</label>
                <select
                  value={filters.location}
                  onChange={e => setFilters({ ...filters, location: e.target.value })}
                  className="w-full bg-gray-800 border border-gray-700 text-gray-300 text-sm rounded-xl px-3 py-2 focus:outline-none focus:border-purple-500"
                >
                  <option value="">Sab cities</option>
                  <option value="Lahore">Lahore</option>
                  <option value="Karachi">Karachi</option>
                  <option value="Islamabad">Islamabad</option>
                  <option value="Remote">Remote</option>
                </select>
              </div>

              {/* Job Type */}
              <div>
                <label className="block text-xs text-gray-500 mb-1.5 font-medium">💼 Job Type</label>
                <select
                  value={filters.jobType}
                  onChange={e => setFilters({ ...filters, jobType: e.target.value })}
                  className="w-full bg-gray-800 border border-gray-700 text-gray-300 text-sm rounded-xl px-3 py-2 focus:outline-none focus:border-purple-500"
                >
                  <option value="">Sab types</option>
                  <option value="Full-time">Full-time</option>
                  <option value="Part-time">Part-time</option>
                  <option value="Remote">Remote</option>
                  <option value="Hybrid">Hybrid</option>
                  <option value="Contract">Contract</option>
                </select>
              </div>

              {/* Salary */}
              <div>
                <label className="block text-xs text-gray-500 mb-1.5 font-medium">💰 Salary Range</label>
                <select
                  value={filters.salary}
                  onChange={e => setFilters({ ...filters, salary: e.target.value })}
                  className="w-full bg-gray-800 border border-gray-700 text-gray-300 text-sm rounded-xl px-3 py-2 focus:outline-none focus:border-purple-500"
                >
                  <option value="">Any salary</option>
                  <option value="0-50000">Under 50K</option>
                  <option value="50000-100000">50K - 100K</option>
                  <option value="100000-200000">100K - 200K</option>
                  <option value="200000+">200K+</option>
                </select>
              </div>

              {/* Experience */}
              <div>
                <label className="block text-xs text-gray-500 mb-1.5 font-medium">🎯 Experience</label>
                <select
                  value={filters.experience}
                  onChange={e => setFilters({ ...filters, experience: e.target.value })}
                  className="w-full bg-gray-800 border border-gray-700 text-gray-300 text-sm rounded-xl px-3 py-2 focus:outline-none focus:border-purple-500"
                >
                  <option value="">Any level</option>
                  <option value="0">Fresher (0 years)</option>
                  <option value="1">1+ years</option>
                  <option value="3">3+ years</option>
                  <option value="5">5+ years</option>
                </select>
              </div>

              {/* Clear filters */}
              {activeFilterCount > 0 && (
                <div className="col-span-2 md:col-span-4 flex justify-end">
                  <button onClick={clearFilters} className="text-red-400 hover:text-red-300 text-xs font-medium flex items-center gap-1 transition">
                    ✕ Sab filters clear karein
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* ── MAIN CONTENT ── */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Results header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-white font-black text-2xl">
              {searchQuery ? `"${searchQuery}" ke liye jobs` : 'Sab Jobs'}
            </h1>
            <p className="text-gray-500 text-sm mt-1">
              {loading ? 'Dhundh raha hai...' : `${filteredJobs.length} jobs mile`}
            </p>
          </div>

          {/* Quick type filters */}
          <div className="hidden md:flex items-center gap-2">
            {['Sab', 'Remote', 'Full-time', 'Part-time'].map(type => (
              <button
                key={type}
                onClick={() => setFilters({ ...filters, jobType: type === 'Sab' ? '' : type })}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition ${
                  (type === 'Sab' && !filters.jobType) || filters.jobType === type
                    ? 'bg-purple-600 text-white'
                    : 'bg-gray-800 text-gray-400 hover:bg-gray-700 border border-gray-700'
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        {/* Loading state */}
        {loading && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="bg-gray-900 border border-gray-800 rounded-2xl p-5 animate-pulse">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-gray-800 rounded-xl" />
                  <div className="flex-1">
                    <div className="h-4 bg-gray-800 rounded w-3/4 mb-2" />
                    <div className="h-3 bg-gray-800 rounded w-1/2" />
                  </div>
                </div>
                <div className="h-3 bg-gray-800 rounded w-full mb-2" />
                <div className="h-3 bg-gray-800 rounded w-2/3" />
              </div>
            ))}
          </div>
        )}

        {/* No results */}
        {!loading && filteredJobs.length === 0 && (
          <div className="text-center py-24">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-white font-bold text-xl mb-2">Koi job nahi mili</h3>
            <p className="text-gray-500 mb-6">"{searchQuery}" ke liye koi result nahi. Doosra keyword try karein.</p>
            <button onClick={clearFilters} className="bg-purple-600 hover:bg-purple-500 text-white font-semibold px-6 py-3 rounded-xl transition">
              Search Clear Karein
            </button>
          </div>
        )}

        {/* Jobs Grid */}
        {!loading && filteredJobs.length > 0 && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredJobs.map((job, i) => (
              <JobCard key={job._id || i} job={job} navigate={navigate} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

// ── JOB CARD COMPONENT ──
const JobCard = ({ job, navigate }) => {
  const daysAgo = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diff = Math.floor((now - date) / (1000 * 60 * 60 * 24));
    if (diff === 0) return 'Aaj';
    if (diff === 1) return '1 din pehle';
    return `${diff} din pehle`;
  };

  return (
    <div
      onClick={() => navigate(`/jobs/${job._id}`)}
      className="bg-gray-900 border border-gray-800 hover:border-purple-500/50 rounded-2xl p-5 transition-all duration-200 hover:-translate-y-1 hover:shadow-xl hover:shadow-purple-900/10 group cursor-pointer"
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          {/* Company logo */}
          <div className="w-12 h-12 bg-gray-800 border border-gray-700 rounded-xl flex items-center justify-center overflow-hidden flex-shrink-0">
            {job.company?.logo ? (
              <img src={job.company.logo} alt={job.company.name} className="w-full h-full object-cover" />
            ) : (
              <span className="text-xl">🏢</span>
            )}
          </div>
          <div>
            <h3 className="text-white font-bold text-sm group-hover:text-purple-400 transition leading-tight">
              {job.title}
            </h3>
            <p className="text-gray-500 text-xs mt-0.5">{job.company?.name || 'Company'}</p>
          </div>
        </div>

        {/* Job type badge */}
        <span className={`text-xs px-2.5 py-1 rounded-full font-medium flex-shrink-0 ${
          job.jobType === 'Remote' ? 'bg-green-500/10 text-green-400 border border-green-500/20' :
          job.jobType === 'Hybrid' ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20' :
          'bg-purple-500/10 text-purple-400 border border-purple-500/20'
        }`}>
          {job.jobType}
        </span>
      </div>

      {/* Description */}
      {job.description && (
        <p className="text-gray-500 text-xs leading-relaxed mb-3 line-clamp-2">
          {job.description}
        </p>
      )}

      {/* Meta info */}
      <div className="flex items-center gap-3 text-gray-500 text-xs mb-3 flex-wrap">
        {job.location && <span className="flex items-center gap-1">📍 {job.location}</span>}
        {job.salary && <span className="flex items-center gap-1">💰 {job.salary.toLocaleString()}/mo</span>}
        {job.experienceLevel !== undefined && <span>🎯 {job.experienceLevel}+ yrs</span>}
      </div>

      {/* Requirements/tags */}
      {job.requirements && job.requirements.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mb-4">
          {job.requirements.slice(0, 3).map((req, i) => (
            <span key={i} className="bg-gray-800 text-gray-400 text-xs px-2.5 py-1 rounded-lg border border-gray-700">
              {req}
            </span>
          ))}
          {job.requirements.length > 3 && (
            <span className="bg-gray-800 text-gray-500 text-xs px-2.5 py-1 rounded-lg border border-gray-700">
              +{job.requirements.length - 3}
            </span>
          )}
        </div>
      )}

      {/* Footer */}
      <div className="flex items-center justify-between pt-3 border-t border-gray-800">
        <span className="text-gray-600 text-xs">{daysAgo(job.createdAt)}</span>
        <div className="flex items-center gap-2">
          <span className="text-gray-500 text-xs">{job.applications?.length || 0} applicants</span>
          <button
            onClick={e => { e.stopPropagation(); navigate(`/jobs/${job._id}`); }}
            className="bg-purple-600/20 hover:bg-purple-600 border border-purple-500/30 hover:border-purple-500 text-purple-400 hover:text-white text-xs font-semibold px-3 py-1.5 rounded-lg transition-all duration-200"
          >
            Apply
          </button>
        </div>
      </div>
    </div>
  );
};

export default Jobs;