import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { setUser } from '../redux/authSlice';
import { USER_API_END_POINT } from '../utils/constant';
import Navbar from '../components/Navbar';
import toast from 'react-hot-toast';

const Profile = () => {
  const { user } = useSelector(store => store.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [editing, setEditing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [input, setInput] = useState({
    fullname: user?.fullname || '',
    email: user?.email || '',
    phoneNumber: user?.phoneNumber || '',
    bio: user?.profile?.bio || '',
    skills: user?.profile?.skills?.join(', ') || '',
  });
  const [file, setFile] = useState(null);

  if (!user) { navigate('/login'); return null; }

  const changeHandler = (e) => setInput({ ...input, [e.target.name]: e.target.value });

  const submitHandler = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    Object.entries(input).forEach(([k, v]) => formData.append(k, v));
    if (file) formData.append('file', file);
    try {
      setLoading(true);
      const res = await axios.put(`${USER_API_END_POINT}/profile/update`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
        withCredentials: true,
      });
      if (res.data.success) {
        dispatch(setUser(res.data.user));
        toast.success('Profile update ho gaya! ✅');
        setEditing(false);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Update nahi ho saka');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-950">
      <Navbar />
      <div className="max-w-4xl mx-auto px-4 py-10">

        {/* Profile Header */}
        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-8 mb-6">
          <div className="flex items-start justify-between flex-wrap gap-4">
            <div className="flex items-center gap-5">
              <div className="relative">
                {user.profile?.profilePhoto ? (
                  <img src={user.profile.profilePhoto} alt="profile" className="w-20 h-20 rounded-2xl object-cover border-2 border-purple-500/40" />
                ) : (
                  <div className="w-20 h-20 bg-gradient-to-br from-purple-600 to-fuchsia-600 rounded-2xl flex items-center justify-center text-white text-3xl font-black">
                    {user.fullname?.charAt(0).toUpperCase()}
                  </div>
                )}
                <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-green-500 rounded-full border-2 border-gray-900" />
              </div>
              <div>
                <h1 className="text-white font-black text-2xl">{user.fullname}</h1>
                <p className="text-gray-400 text-sm mt-0.5">{user.email}</p>
                <span className={`inline-block mt-2 text-xs px-3 py-1 rounded-full font-semibold ${user.role === 'recruiter' ? 'bg-blue-500/15 text-blue-400 border border-blue-500/25' : 'bg-purple-500/15 text-purple-400 border border-purple-500/25'}`}>
                  {user.role === 'recruiter' ? '💼 Recruiter' : '🎓 Student'}
                </span>
              </div>
            </div>
            <button onClick={() => setEditing(!editing)} className="bg-gray-800 hover:bg-gray-700 border border-gray-700 text-white text-sm font-semibold px-5 py-2.5 rounded-xl transition">
              {editing ? '✕ Cancel' : '✏️ Edit Profile'}
            </button>
          </div>
          {user.profile?.bio && !editing && <p className="text-gray-400 text-sm mt-5 leading-relaxed border-t border-gray-800 pt-5">{user.profile.bio}</p>}
          {user.profile?.skills?.length > 0 && !editing && (
            <div className="mt-4">
              <p className="text-gray-500 text-xs uppercase tracking-wider font-semibold mb-2">Skills</p>
              <div className="flex flex-wrap gap-2">
                {user.profile.skills.map((s, i) => (
                  <span key={i} className="bg-purple-500/10 border border-purple-500/25 text-purple-300 text-xs px-3 py-1.5 rounded-lg font-medium">{s}</span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Edit Form */}
        {editing && (
          <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 mb-6">
            <h2 className="text-white font-bold text-lg mb-5">✏️ Profile Edit Karein</h2>
            <form onSubmit={submitHandler} className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-gray-400 font-medium mb-1.5">Full Name</label>
                  <input name="fullname" value={input.fullname} onChange={changeHandler} className="w-full bg-gray-800 border border-gray-700 text-white rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-purple-500 transition" />
                </div>
                <div>
                  <label className="block text-xs text-gray-400 font-medium mb-1.5">Phone</label>
                  <input name="phoneNumber" value={input.phoneNumber} onChange={changeHandler} className="w-full bg-gray-800 border border-gray-700 text-white rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-purple-500 transition" />
                </div>
              </div>
              <div>
                <label className="block text-xs text-gray-400 font-medium mb-1.5">Bio</label>
                <textarea name="bio" value={input.bio} onChange={changeHandler} rows={3} placeholder="Apne baare mein likhein..." className="w-full bg-gray-800 border border-gray-700 text-white rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-purple-500 transition resize-none placeholder-gray-600" />
              </div>
              <div>
                <label className="block text-xs text-gray-400 font-medium mb-1.5">Skills (comma se alag karein)</label>
                <input name="skills" value={input.skills} onChange={changeHandler} placeholder="React, Node.js, Python..." className="w-full bg-gray-800 border border-gray-700 text-white rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-purple-500 transition placeholder-gray-600" />
              </div>
              <div>
                <label className="block text-xs text-gray-400 font-medium mb-1.5">Resume (PDF)</label>
                <label className="flex items-center gap-3 bg-gray-800 border border-gray-700 border-dashed rounded-xl px-4 py-3 cursor-pointer hover:border-purple-500 transition">
                  <input type="file" accept=".pdf" onChange={e => setFile(e.target.files?.[0])} className="hidden" />
                  <span className="text-2xl">📄</span>
                  <span className="text-gray-400 text-sm">{file ? file.name : 'Resume upload karein (PDF)'}</span>
                </label>
              </div>
              <div className="flex gap-3 pt-2">
                <button type="submit" disabled={loading} className="bg-gradient-to-r from-purple-600 to-fuchsia-600 hover:from-purple-500 hover:to-fuchsia-500 disabled:opacity-50 text-white font-semibold px-6 py-3 rounded-xl transition text-sm flex items-center gap-2">
                  {loading ? <><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />Saving...</> : '💾 Save Karein'}
                </button>
                <button type="button" onClick={() => setEditing(false)} className="bg-gray-800 hover:bg-gray-700 border border-gray-700 text-gray-300 font-semibold px-6 py-3 rounded-xl transition text-sm">Cancel</button>
              </div>
            </form>
          </div>
        )}

        {/* Info Grid */}
        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-gray-900 border border-gray-800 rounded-2xl p-5">
            <h3 className="text-white font-bold text-sm mb-4">👤 Personal Info</h3>
            <div className="space-y-3">
              {[{ icon: '📧', label: 'Email', value: user.email }, { icon: '📱', label: 'Phone', value: user.phoneNumber || 'Add karein' }, { icon: '💼', label: 'Role', value: user.role }].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <span className="text-lg">{item.icon}</span>
                  <div><p className="text-gray-500 text-xs">{item.label}</p><p className="text-gray-300 text-sm font-medium">{item.value}</p></div>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-gray-900 border border-gray-800 rounded-2xl p-5">
            <h3 className="text-white font-bold text-sm mb-4">📄 Resume</h3>
            {user.profile?.resume ? (
              <div>
                <div className="flex items-center gap-3 bg-gray-800 border border-gray-700 rounded-xl p-3 mb-3">
                  <span className="text-2xl">📄</span>
                  <div className="flex-1 min-w-0">
                    <p className="text-white text-sm font-medium truncate">{user.profile.resumeOriginalName || 'Resume.pdf'}</p>
                    <p className="text-gray-500 text-xs">Uploaded ✅</p>
                  </div>
                </div>
                <a href={user.profile.resume} target="_blank" rel="noreferrer" className="text-purple-400 hover:text-purple-300 text-sm font-medium transition">👁️ Resume dekhein →</a>
              </div>
            ) : (
              <div className="text-center py-6">
                <div className="text-4xl mb-3">📄</div>
                <p className="text-gray-500 text-sm mb-3">Resume upload nahi hai</p>
                <button onClick={() => setEditing(true)} className="text-purple-400 hover:text-purple-300 text-sm font-medium">Upload karein →</button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;