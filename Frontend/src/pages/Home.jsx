import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { setSearchQuery } from '../redux/jobSlice';
import Navbar from '../components/Navbar';

const Home = () => {
  const [query, setQuery] = useState('');
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector(store => store.auth);

  const searchHandler = () => {
    dispatch(setSearchQuery(query));
    navigate('/jobs');
  };

  const features = [
    {
      icon: '📄',
      title: 'Smart Resume Builder',
      desc: 'AI se apna resume optimize karein. ATS-friendly format mein seconds mein tayar.',
      badge: 'AI Powered',
      badgeColor: 'bg-purple-500/20 text-purple-300 border-purple-500/30',
      gradient: 'from-purple-900/40 to-violet-900/20',
      border: 'border-purple-500/20 hover:border-purple-400/50',
    },
    {
      icon: '🎯',
      title: 'Auto Job Match',
      desc: 'Apne skills ke mutabiq best jobs automatically match hongi. Time waste mat karein.',
      badge: 'Smart Match',
      badgeColor: 'bg-blue-500/20 text-blue-300 border-blue-500/30',
      gradient: 'from-blue-900/40 to-cyan-900/20',
      border: 'border-blue-500/20 hover:border-blue-400/50',
    },
    {
      icon: '✉️',
      title: 'Cover Letter Generator',
      desc: 'Har job ke liye personalized cover letter. Recruiter ka attention guaranteed.',
      badge: 'Auto Generate',
      badgeColor: 'bg-pink-500/20 text-pink-300 border-pink-500/30',
      gradient: 'from-pink-900/40 to-rose-900/20',
      border: 'border-pink-500/20 hover:border-pink-400/50',
    },
    {
      icon: '🎤',
      title: 'Interview Preparation',
      desc: 'AI mock interviews se practice karein. Confidence boost karein aur selected hon.',
      badge: 'Practice Mode',
      badgeColor: 'bg-green-500/20 text-green-300 border-green-500/30',
      gradient: 'from-green-900/40 to-emerald-900/20',
      border: 'border-green-500/20 hover:border-green-400/50',
    },
    {
      icon: '📊',
      title: 'Application Tracker',
      desc: 'Saari applications ek jagah. Status track karein aur follow-ups ka reminder payein.',
      badge: 'Track All',
      badgeColor: 'bg-orange-500/20 text-orange-300 border-orange-500/30',
      gradient: 'from-orange-900/40 to-amber-900/20',
      border: 'border-orange-500/20 hover:border-orange-400/50',
    },
    {
      icon: '🌐',
      title: 'One-Click Apply',
      desc: 'Hazaaron jobs par ek click mein apply karein. Profile ek baar banao, sab jagah bhejo.',
      badge: '1-Click',
      badgeColor: 'bg-teal-500/20 text-teal-300 border-teal-500/30',
      gradient: 'from-teal-900/40 to-cyan-900/20',
      border: 'border-teal-500/20 hover:border-teal-400/50',
    },
  ];

  const testimonials = [
    { name: 'Ahmad Raza', role: 'Software Engineer @ Systems Ltd', img: '👨‍💻', text: 'JobPortal ne mere liye ek hafte mein 3 interviews arrange kiye. Pehle mahine hi job mil gayi!', location: 'Lahore', salary: '+85K salary' },
    { name: 'Sara Khan', role: 'UI Designer @ Netsol', img: '👩‍🎨', text: 'Resume builder se mera CV bilkul professional lag raha tha. HR ne khud kaha best resume tha.', location: 'Karachi', salary: '+60K salary' },
    { name: 'Usman Ali', role: 'Data Analyst @ Jazz', img: '👨‍💼', text: 'Interview prep feature ne sab kuch badal diya. Mock interviews ke baad real interview easy laga.', location: 'Islamabad', salary: '+70K salary' },
    { name: 'Fatima Malik', role: 'PM @ Arbisoft', img: '👩‍💼', text: 'Auto job match ne bilkul mere profile ke mutabiq jobs suggest kiye. Waste time zero!', location: 'Lahore', salary: '+120K salary' },
    { name: 'Hassan Sheikh', role: 'DevOps @ TechVista', img: '👨‍🔧', text: '2 hafton mein 5 companies se offers aaye. JobPortal ke bina itna fast possible nahi tha.', location: 'Karachi', salary: '+150K salary' },
    { name: 'Ayesha Noor', role: 'Marketing @ Unilever', img: '👩‍💻', text: 'Cover letter generator kamaal ka hai! Personalized letters ne mujhe crowd se alag kar diya.', location: 'Lahore', salary: '+90K salary' },
  ];

  const faqs = [
    { q: 'JobPortal kya hai aur kaise kaam karta hai?', a: 'JobPortal Pakistan ka AI-powered job portal hai. Aap apna profile banayein, jobs search karein aur one-click se apply karein. Hamara AI aapke skills ke mutabiq best jobs suggest karta hai.' },
    { q: 'Kya JobPortal free hai?', a: 'Haan! Basic features bilkul free hain. Resume builder, job search, aur apply karna sab free. Premium features ke liye Pro plan available hai.' },
    { q: 'Mera resume ATS-friendly hoga?', a: 'Bilkul! Hamara resume builder specifically ATS systems ko pass karne ke liye design kiya gaya hai. 95% success rate hai.' },
    { q: 'Kya main multiple jobs par ek saath apply kar sakta hun?', a: 'Haan! One-Click Apply feature se aap ek hi baar mein hazaaron relevant jobs par apply kar sakte hain.' },
    { q: 'Interview preparation feature kaise kaam karta hai?', a: 'AI aapke job role ke mutabiq common interview questions generate karta hai. Aap practice karein, AI feedback de ga aur improvement suggest karega.' },
    { q: 'Recruiter ke liye kya features hain?', a: 'Recruiters job post kar sakte hain, applications manage kar sakte hain, candidates filter kar sakte hain aur directly message kar sakte hain.' },
  ];

  const [openFaq, setOpenFaq] = useState(null);

  return (
    <div className="min-h-screen bg-gray-950">
      <Navbar />

      {/* ══════════════════════════════════════
          HERO SECTION
      ══════════════════════════════════════ */}
      <section className="relative overflow-hidden">
        {/* BG effects */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-purple-700 opacity-[0.08] rounded-full blur-[150px]" />
          <div className="absolute top-1/2 right-0 w-[300px] h-[300px] bg-blue-600 opacity-[0.05] rounded-full blur-[80px]" />
          <div className="absolute inset-0" style={{
            backgroundImage: 'radial-gradient(circle, rgba(139,92,246,0.03) 1px, transparent 1px)',
            backgroundSize: '30px 30px'
          }} />
        </div>

        <div className="relative max-w-5xl mx-auto px-6 pt-24 pb-20 text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-purple-500/10 border border-purple-500/25 rounded-full px-4 py-1.5 mb-6">
            <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" />
            <span className="text-purple-300 text-xs font-semibold tracking-wider uppercase">Pakistan ka #1 AI Job Portal</span>
          </div>

          {/* Heading */}
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-black text-white leading-tight tracking-tight mb-5">
            Weeks Nahi,{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-fuchsia-400 to-pink-400">
              Days Mein
            </span>
            <br />Job Payein
          </h1>

          <p className="text-gray-400 text-lg max-w-xl mx-auto mb-10 leading-relaxed">
            JobPortal aapka resume optimize karta hai, perfect jobs match karta hai, aur automatically apply karta hai — aap sirf interview ki tayari karein.
          </p>

          {/* CTA Buttons */}
          <div className="flex items-center justify-center gap-3 mb-12 flex-wrap">
            <Link to="/register" className="bg-gradient-to-r from-purple-600 to-fuchsia-600 hover:from-purple-500 hover:to-fuchsia-500 text-white font-bold px-8 py-4 rounded-2xl transition-all duration-200 shadow-lg shadow-purple-900/50 text-base flex items-center gap-2">
              🚀 Free Mein Shuru Karein
            </Link>
            <button onClick={() => navigate('/jobs')} className="bg-gray-800/80 hover:bg-gray-700 border border-gray-700 hover:border-gray-600 text-white font-semibold px-8 py-4 rounded-2xl transition-all duration-200 text-base">
              Jobs Browse Karein →
            </button>
          </div>

          {/* Social proof */}
          <div className="flex items-center justify-center gap-6 text-sm text-gray-500 mb-16 flex-wrap">
            {[
              { icon: '✅', text: 'Free sign up' },
              { icon: '⚡', text: '2 min setup' },
              { icon: '🎯', text: 'AI-powered matching' },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-1.5">
                <span>{item.icon}</span>
                <span>{item.text}</span>
              </div>
            ))}
          </div>

          {/* Search Bar */}
          <div className="max-w-2xl mx-auto mb-4">
            <div className="flex items-center gap-2 bg-gray-900 border border-gray-700 rounded-2xl p-2 shadow-2xl focus-within:border-purple-500/60 transition-all duration-300">
              <div className="flex items-center gap-2 pl-3 flex-1">
                <svg className="w-4 h-4 text-gray-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                <input
                  type="text"
                  value={query}
                  onChange={e => setQuery(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && searchHandler()}
                  placeholder="Job title, skills, ya company..."
                  className="flex-1 bg-transparent text-white placeholder-gray-500 focus:outline-none text-sm py-2.5"
                />
              </div>
              <button onClick={searchHandler} className="bg-purple-600 hover:bg-purple-500 text-white font-semibold px-6 py-3 rounded-xl transition text-sm whitespace-nowrap">
                Search
              </button>
            </div>
          </div>

          {/* Popular tags */}
          <div className="flex items-center justify-center gap-2 flex-wrap text-xs text-gray-500">
            <span>Trending:</span>
            {['React Developer', 'UI/UX Designer', 'Python', 'Data Analyst', 'Node.js', 'Flutter'].map(tag => (
              <button key={tag} onClick={() => { dispatch(setSearchQuery(tag)); navigate('/jobs'); }}
                className="px-3 py-1 bg-gray-800/60 hover:bg-purple-500/20 hover:text-purple-400 border border-gray-700/80 hover:border-purple-500/40 rounded-full transition-all text-gray-400">
                {tag}
              </button>
            ))}
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 max-w-sm mx-auto mt-16">
            {[
              { num: '10K+', label: 'Active Jobs' },
              { num: '5K+', label: 'Companies' },
              { num: '50K+', label: 'Hired' },
            ].map((s, i) => (
              <div key={i} className="text-center">
                <div className="text-3xl font-black text-white">{s.num}</div>
                <div className="text-gray-500 text-xs mt-0.5">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          FEATURES SECTION
      ══════════════════════════════════════ */}
      <section className="border-t border-gray-800/50 bg-gray-900/10">
        <div className="max-w-6xl mx-auto px-6 py-20">
          <div className="text-center mb-14">
            <p className="text-purple-400 text-sm font-semibold uppercase tracking-widest mb-3">Features</p>
            <h2 className="text-4xl font-black text-white mb-4">Job Fast Pane Ke Liye Sab Kuch</h2>
            <p className="text-gray-500 max-w-xl mx-auto">Ek platform pe saari zarooraten. Resume se leke interview tak — hum aapke saath hain.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {features.map((f, i) => (
              <div key={i} className={`bg-gradient-to-br ${f.gradient} border ${f.border} rounded-2xl p-6 transition-all duration-200 hover:-translate-y-1 group`}>
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 bg-gray-800/60 rounded-xl flex items-center justify-center text-2xl border border-gray-700/50">
                    {f.icon}
                  </div>
                  <span className={`text-xs px-2.5 py-1 rounded-full border font-medium ${f.badgeColor}`}>
                    {f.badge}
                  </span>
                </div>
                <h3 className="text-white font-bold text-base mb-2 group-hover:text-purple-300 transition">{f.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          HOW IT WORKS
      ══════════════════════════════════════ */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <div className="text-center mb-14">
          <p className="text-purple-400 text-sm font-semibold uppercase tracking-widest mb-3">Process</p>
          <h2 className="text-4xl font-black text-white mb-4">Sirf 3 Steps Mein Job Payein</h2>
          <p className="text-gray-500">Pehle din se hi results dekhein</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 relative">
          {/* connector */}
          <div className="hidden md:block absolute top-12 left-[38%] right-[38%] h-px bg-gradient-to-r from-transparent via-purple-500/30 to-transparent" />
          {[
            { num: '01', icon: '👤', title: 'Profile Setup', desc: 'Resume upload karein, skills add karein. 2 minute ka kaam. Ek baar karo, sab jagah kaam aayega.', action: 'Account Banayein', link: '/register' },
            { num: '02', icon: '🔍', title: 'Jobs Match Hon', desc: 'AI aapke profile ko analyze karke best matching jobs suggest karega. Manual search ki zaroorat nahi.', action: 'Jobs Dekhein', link: '/jobs' },
            { num: '03', icon: '✅', title: 'Apply & Hired!', desc: 'One-click apply karein. Interview prep karein. Job offer payein. Itna hi simple hai.', action: 'Shuru Karein', link: '/register' },
          ].map((step, i) => (
            <div key={i} className="bg-gray-900 border border-gray-800 hover:border-purple-500/30 rounded-2xl p-8 text-center transition-all duration-200 hover:-translate-y-1 relative">
              <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-purple-600 text-white text-xs font-black px-3 py-0.5 rounded-full">
                {step.num}
              </div>
              <div className="text-5xl mb-5 mt-2">{step.icon}</div>
              <h3 className="text-white font-bold text-lg mb-3">{step.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed mb-5">{step.desc}</p>
              <Link to={step.link} className="inline-block text-purple-400 hover:text-purple-300 text-sm font-semibold border border-purple-500/30 hover:border-purple-400/50 px-4 py-2 rounded-xl transition">
                {step.action} →
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* ══════════════════════════════════════
          TESTIMONIALS
      ══════════════════════════════════════ */}
      <section className="border-t border-gray-800/50 bg-gray-900/20">
        <div className="max-w-6xl mx-auto px-6 py-20">
          <div className="text-center mb-4">
            <p className="text-purple-400 text-sm font-semibold uppercase tracking-widest mb-3">Success Stories</p>
            <h2 className="text-4xl font-black text-white mb-2">Unki Kahaniyaan Jo Hire Ho Gaye</h2>
            <p className="text-gray-500 mb-2">50,000+ professionals ne apna dream job paya</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mt-12">
            {testimonials.map((t, i) => (
              <div key={i} className="bg-gray-900 border border-gray-800 hover:border-gray-700 rounded-2xl p-5 transition-all duration-200">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-gray-800 border border-gray-700 rounded-full flex items-center justify-center text-xl">
                    {t.img}
                  </div>
                  <div>
                    <div className="text-white font-bold text-sm">{t.name}</div>
                    <div className="text-gray-500 text-xs">{t.role}</div>
                  </div>
                  <div className="ml-auto text-right">
                    <div className="text-green-400 text-xs font-semibold">{t.salary}</div>
                    <div className="text-gray-600 text-xs">{t.location}</div>
                  </div>
                </div>
                <p className="text-gray-400 text-sm leading-relaxed">"{t.text}"</p>
                <div className="flex gap-0.5 mt-3">
                  {[...Array(5)].map((_, j) => (
                    <span key={j} className="text-yellow-400 text-xs">★</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          CTA BANNER
      ══════════════════════════════════════ */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <div className="relative overflow-hidden bg-gradient-to-br from-purple-900/50 via-violet-900/30 to-blue-900/20 border border-purple-500/20 rounded-3xl p-14 text-center">
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-48 bg-purple-600 opacity-[0.12] rounded-full blur-3xl" />
          </div>
          <div className="relative">
            <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-4 py-1.5 mb-6">
              <span className="text-sm">🎉</span>
              <span className="text-gray-300 text-xs font-medium">Aaj 127 log hire hue</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
              {user ? `Welcome, ${user.fullname}! 👋` : 'Aap Agla Success Story Hain'}
            </h2>
            <p className="text-gray-400 mb-8 text-lg max-w-xl mx-auto">
              {user ? 'Aapke liye nayi jobs wait kar rahi hain. Abhi check karein!' : 'Free account banayein — koi credit card nahi chahiye. Abhi shuru karein.'}
            </p>
            <div className="flex items-center justify-center gap-4 flex-wrap">
              {user ? (
                <button onClick={() => navigate('/jobs')} className="bg-gradient-to-r from-purple-600 to-fuchsia-600 hover:from-purple-500 hover:to-fuchsia-500 text-white font-bold px-10 py-4 rounded-2xl transition shadow-lg shadow-purple-900/50 text-lg">
                  Jobs Dekhein →
                </button>
              ) : (
                <>
                  <Link to="/register" className="bg-gradient-to-r from-purple-600 to-fuchsia-600 hover:from-purple-500 hover:to-fuchsia-500 text-white font-bold px-10 py-4 rounded-2xl transition shadow-lg shadow-purple-900/50 text-lg">
                    Free Mein Shuru Karein →
                  </Link>
                  <Link to="/login" className="bg-gray-800/80 hover:bg-gray-700 border border-gray-700 text-white font-semibold px-8 py-4 rounded-2xl transition text-lg">
                    Login
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          FAQ SECTION
      ══════════════════════════════════════ */}
      <section className="border-t border-gray-800/50 bg-gray-900/10">
        <div className="max-w-3xl mx-auto px-6 py-20">
          <div className="text-center mb-12">
            <p className="text-purple-400 text-sm font-semibold uppercase tracking-widest mb-3">FAQ</p>
            <h2 className="text-4xl font-black text-white mb-4">Aksar Pooche Jane Wale Sawalat</h2>
            <p className="text-gray-500">Koi confusion? Hum jawab dete hain.</p>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <div key={i} className={`border rounded-2xl overflow-hidden transition-all duration-200 ${openFaq === i ? 'border-purple-500/40 bg-purple-900/10' : 'border-gray-800 bg-gray-900/40 hover:border-gray-700'}`}>
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between p-5 text-left"
                >
                  <span className="text-white font-semibold text-sm pr-4">{faq.q}</span>
                  <span className={`text-purple-400 text-lg transition-transform duration-200 flex-shrink-0 ${openFaq === i ? 'rotate-45' : ''}`}>+</span>
                </button>
                {openFaq === i && (
                  <div className="px-5 pb-5">
                    <p className="text-gray-400 text-sm leading-relaxed">{faq.a}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          FOOTER
      ══════════════════════════════════════ */}
      <footer className="border-t border-gray-800/60">
        <div className="max-w-6xl mx-auto px-6 py-14">
          <div className="grid md:grid-cols-5 gap-8 mb-12">
            {/* Brand col */}
            <div className="md:col-span-2">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-9 h-9 bg-purple-600 rounded-xl flex items-center justify-center text-white font-bold text-base">J</div>
                <span className="text-white text-xl font-black">Job<span className="text-purple-400">Portal</span></span>
              </div>
              <p className="text-gray-500 text-sm leading-relaxed mb-5 max-w-xs">
                Pakistan ka sabse smart job portal. AI se powered, humans ke liye designed.
              </p>
              <div className="flex gap-2">
                {['🐦', '💼', '📘', '📸'].map((icon, i) => (
                  <button key={i} className="w-9 h-9 bg-gray-800 hover:bg-purple-600 border border-gray-700 hover:border-purple-500 rounded-lg flex items-center justify-center text-sm transition-all duration-200">
                    {icon}
                  </button>
                ))}
              </div>
            </div>

            {/* Link cols */}
            {[
              { title: 'Job Seekers', links: ['Jobs Browse', 'My Applications', 'Resume Builder', 'Interview Prep', 'Profile'] },
              { title: 'Recruiters', links: ['Job Post Karein', 'Dashboard', 'Candidates', 'Analytics', 'Pricing'] },
              { title: 'Company', links: ['About Us', 'Blog', 'Careers', 'Contact', 'Privacy Policy'] },
            ].map((col, i) => (
              <div key={i}>
                <h4 className="text-white font-bold text-sm mb-4">{col.title}</h4>
                <ul className="space-y-2.5">
                  {col.links.map(link => (
                    <li key={link}>
                      <a href="#" className="text-gray-500 hover:text-purple-400 text-sm transition-colors duration-150">{link}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Bottom bar */}
          <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-gray-600 text-sm">© 2026 JobPortal Pakistan. Tamam huqooq mahfooz hain.</p>
            <div className="flex items-center gap-4 text-gray-600 text-sm">
              <a href="#" className="hover:text-gray-400 transition">Privacy</a>
              <a href="#" className="hover:text-gray-400 transition">Terms</a>
              <span>Made with ❤️ in Pakistan 🇵🇰</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;