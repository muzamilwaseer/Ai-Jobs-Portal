import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import axios from 'axios';
import { setUser } from '../redux/authSlice';
import { USER_API_END_POINT } from '../utils/constant';
import toast from 'react-hot-toast';

const Navbar = () => {
  const { user } = useSelector(store => store.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const logoutHandler = async () => {
    try {
      const res = await axios.get(`${USER_API_END_POINT}/logout`, { withCredentials: true });
      if (res.data.success) {
        dispatch(setUser(null));
        navigate('/login');
        toast.success(res.data.message);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Logout failed');
    }
  };

  return (
    <nav className="bg-gray-950 border-b border-gray-800 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-9 h-9 bg-purple-600 rounded-xl flex items-center justify-center text-white font-bold text-lg group-hover:bg-purple-500 transition">J</div>
            <span className="text-white text-xl font-bold">Job<span className="text-purple-400">Portal</span></span>
          </Link>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-6">
            <Link to="/" className="text-gray-400 hover:text-white transition text-sm font-medium">Home</Link>
            <Link to="/jobs" className="text-gray-400 hover:text-white transition text-sm font-medium">Jobs</Link>
            {user?.role === 'recruiter' && (
              <>
                <Link to="/admin/companies" className="text-gray-400 hover:text-white transition text-sm font-medium">Companies</Link>
                <Link to="/admin/jobs" className="text-gray-400 hover:text-white transition text-sm font-medium">My Jobs</Link>
              </>
            )}
          </div>

          {/* Right Side */}
          <div className="hidden md:flex items-center gap-3">
            {!user ? (
              <>
                <Link to="/login" className="text-gray-400 hover:text-white transition text-sm font-medium px-4 py-2">Login</Link>
                <Link to="/register" className="bg-purple-600 hover:bg-purple-700 text-white text-sm font-medium px-4 py-2 rounded-xl transition">Register</Link>
              </>
            ) : (
              <div className="flex items-center gap-3">
                <Link to="/profile" className="flex items-center gap-2 bg-gray-800 hover:bg-gray-700 px-3 py-2 rounded-xl transition">
                  {user.profile?.profilePhoto ? (
                    <img src={user.profile.profilePhoto} alt="profile" className="w-7 h-7 rounded-full object-cover" />
                  ) : (
                    <div className="w-7 h-7 bg-purple-600 rounded-full flex items-center justify-center text-white text-xs font-bold">
                      {user.fullname?.charAt(0).toUpperCase()}
                    </div>
                  )}
                  <span className="text-white text-sm font-medium">{user.fullname}</span>
                </Link>
                <button
                  onClick={logoutHandler}
                  className="text-gray-400 hover:text-red-400 transition text-sm font-medium px-3 py-2 rounded-xl hover:bg-gray-800"
                >
                  Logout
                </button>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden text-gray-400 hover:text-white transition p-2">
            {menuOpen ? '✕' : '☰'}
          </button>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden border-t border-gray-800 py-4 space-y-2">
            <Link to="/" onClick={() => setMenuOpen(false)} className="block text-gray-400 hover:text-white px-4 py-2 rounded-xl hover:bg-gray-800 transition text-sm">Home</Link>
            <Link to="/jobs" onClick={() => setMenuOpen(false)} className="block text-gray-400 hover:text-white px-4 py-2 rounded-xl hover:bg-gray-800 transition text-sm">Jobs</Link>
            {!user ? (
              <>
                <Link to="/login" onClick={() => setMenuOpen(false)} className="block text-gray-400 hover:text-white px-4 py-2 rounded-xl hover:bg-gray-800 transition text-sm">Login</Link>
                <Link to="/register" onClick={() => setMenuOpen(false)} className="block bg-purple-600 text-white px-4 py-2 rounded-xl text-sm">Register</Link>
              </>
            ) : (
              <button onClick={logoutHandler} className="block w-full text-left text-red-400 px-4 py-2 rounded-xl hover:bg-gray-800 transition text-sm">Logout</button>
            )}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;