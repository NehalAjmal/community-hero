import { useEffect, useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import Button from '../components/common/Button';
import { getStats } from '../api/stats';

export default function Landing() {
  const { user } = useAuth();
  const [stats, setStats] = useState({ total_issues: 0, resolved_issues: 0, total_users: 0, resolved_percentage: 0 });

  useEffect(() => {
    getStats().then(res => setStats(res.data)).catch(console.error);
  }, []);

  if (user) {
    return <Navigate to="/home" />;
  }

  return (
    <div className="min-h-screen bg-[#FAFAF8] overflow-x-hidden selection:bg-[#FBBF24] relative">
      <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#000_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none -z-20"></div>
      {/* Navbar */}
      <nav className="absolute top-0 left-0 right-0 z-50 p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto">
        <div className="card-neo px-6 h-16 flex items-center justify-between">
          <div className="text-2xl font-black text-gray-900 tracking-tighter flex items-center">
            <div className="w-10 h-10 bg-[#FBBF24] border-2 border-gray-900 rounded-xl flex items-center justify-center mr-3 shadow-[2px_2px_0px_0px_rgba(17,24,39,1)]">
              <svg className="w-6 h-6 text-gray-900" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
            </div>
             Community Hero
          </div>
          <div className="flex space-x-4">
            <Link to="/login"><Button variant="outline" className="px-5 py-2">Login</Button></Link>
            <Link to="/register"><Button className="px-5 py-2" variant="primary">Sign Up</Button></Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-40 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center relative z-10">
        <div className="absolute top-20 left-10 w-32 h-32 bg-[#FBBF24] rounded-full border-4 border-gray-900 shadow-[8px_8px_0px_0px_rgba(17,24,39,1)] -z-10 animate-bounce delay-100 hidden md:block"></div>
        <div className="absolute bottom-20 right-10 w-24 h-24 bg-[#10B981] rounded-xl border-4 border-gray-900 shadow-[8px_8px_0px_0px_rgba(17,24,39,1)] -z-10 animate-[spin_6s_linear_infinite] hidden md:block"></div>
        <div className="absolute top-40 right-1/4 w-16 h-16 bg-[#A855F7] rounded-full border-4 border-gray-900 shadow-[4px_4px_0px_0px_rgba(17,24,39,1)] -z-10 animate-pulse hidden lg:block"></div>
        
        <h1 className="text-6xl md:text-8xl font-black text-gray-900 tracking-tighter mb-8 leading-[1.1] uppercase">
          Your City. <br />
          <span className="text-[#3B82F6] inline-block -rotate-2 transform hover:rotate-0 transition-transform">Your Voice.</span> <br />
          Your Impact.
        </h1>
        <p className="mt-8 max-w-2xl text-xl font-bold text-gray-700 mx-auto mb-10 leading-relaxed border-2 border-gray-900 p-6 bg-white rounded-2xl shadow-[4px_4px_0px_0px_rgba(17,24,39,1)]">
          The AI-powered platform that empowers citizens to report, verify, and resolve community infrastructure issues in real-time.
        </p>
        <div className="flex justify-center mt-12">
          <Link to="/register" className="inline-block group">
            <Button className="text-2xl px-12 py-6 flex items-center shadow-[6px_6px_0px_0px_rgba(17,24,39,1)] bg-[#F97316] hover:bg-[#EA580C] text-white border-4 border-gray-900" variant="primary">
              START REPORTING
              <svg className="w-8 h-8 ml-3 group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="3"><path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
            </Button>
          </Link>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 px-4 max-w-7xl mx-auto relative z-20">
        <div className="absolute -top-10 left-1/3 w-20 h-40 bg-[#FBCFE8] rounded-full border-4 border-gray-900 shadow-[8px_8px_0px_0px_rgba(17,24,39,1)] -z-10 -rotate-45 animate-pulse hidden md:block"></div>
        <div className="absolute bottom-10 -left-10 w-28 h-28 bg-[#3B82F6] rounded-xl border-4 border-gray-900 shadow-[8px_8px_0px_0px_rgba(17,24,39,1)] -z-10 animate-bounce hidden lg:block" style={{animationDelay: '1s'}}></div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="card-neo bg-[#3B82F6] p-8 text-center text-gray-900">
            <div className="text-6xl font-black mb-2 tracking-tighter">{stats.total_issues}</div>
            <div className="font-bold text-xl uppercase tracking-widest text-gray-900">Issues Reported</div>
          </div>
          <div className="card-neo bg-[#10B981] p-8 text-center text-gray-900 transform md:-translate-y-4">
            <div className="text-6xl font-black mb-2 tracking-tighter">{stats.resolved_issues}</div>
            <div className="font-bold text-xl uppercase tracking-widest text-gray-900">Issues Resolved</div>
          </div>
          <div className="card-neo bg-[#FBBF24] p-8 text-center text-gray-900">
            <div className="text-6xl font-black mb-2 tracking-tighter">{stats.total_users}</div>
            <div className="font-bold text-xl uppercase tracking-widest text-gray-900">Heroes Joined</div>
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative z-10">
        <div className="absolute top-40 right-10 w-32 h-32 bg-[#F97316] rounded-full border-4 border-gray-900 shadow-[8px_8px_0px_0px_rgba(17,24,39,1)] -z-10 animate-bounce hidden md:block" style={{animationDelay: '0.5s'}}></div>
        <div className="absolute bottom-40 left-1/4 w-24 h-24 bg-[#D1FAE5] rounded-xl border-4 border-gray-900 shadow-[8px_8px_0px_0px_rgba(17,24,39,1)] -z-10 animate-[spin_8s_linear_infinite] hidden lg:block"></div>
        <div className="absolute -bottom-10 right-1/3 w-40 h-20 bg-[#DDD6FE] rounded-full border-4 border-gray-900 shadow-[8px_8px_0px_0px_rgba(17,24,39,1)] -z-10 rotate-12 animate-pulse hidden md:block"></div>

        <h2 className="text-5xl font-black text-center text-gray-900 mb-20 uppercase tracking-tighter">How it Works</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div className="card-neo p-8 text-center bg-[#FBCFE8]">
            <div className="bg-white w-24 h-24 rounded-full border-4 border-gray-900 flex items-center justify-center mx-auto mb-8 shadow-[4px_4px_0px_0px_rgba(17,24,39,1)]">
              <svg className="w-10 h-10 text-gray-900" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2.5"><path strokeLinecap="round" strokeLinejoin="round" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" /><path strokeLinecap="round" strokeLinejoin="round" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
            </div>
            <h3 className="text-2xl font-black text-gray-900 mb-4 uppercase">1. Snap a Photo</h3>
            <p className="text-gray-700 font-bold leading-relaxed">Take a picture of a pothole, broken streetlight, or any local issue.</p>
          </div>
          <div className="card-neo p-8 text-center bg-[#DDD6FE] transform md:-translate-y-8">
            <div className="bg-white w-24 h-24 rounded-full border-4 border-gray-900 flex items-center justify-center mx-auto mb-8 shadow-[4px_4px_0px_0px_rgba(17,24,39,1)]">
              <svg className="w-10 h-10 text-gray-900" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2.5"><path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
            </div>
            <h3 className="text-2xl font-black text-gray-900 mb-4 uppercase">2. AI Analyzes It</h3>
            <p className="text-gray-700 font-bold leading-relaxed">Our Gemini AI instantly categorizes the issue and writes the description.</p>
          </div>
          <div className="card-neo p-8 text-center bg-[#D1FAE5]">
            <div className="bg-white w-24 h-24 rounded-full border-4 border-gray-900 flex items-center justify-center mx-auto mb-8 shadow-[4px_4px_0px_0px_rgba(17,24,39,1)]">
              <svg className="w-10 h-10 text-gray-900" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2.5"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
            </div>
            <h3 className="text-2xl font-black text-gray-900 mb-4 uppercase">3. Community Verifies</h3>
            <p className="text-gray-700 font-bold leading-relaxed">Locals verify the issue, earning points, and authorities get notified.</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t-4 border-gray-900 py-12 text-center bg-gray-900 text-white mt-10">
        <p className="font-bold text-lg uppercase tracking-widest">Built with passion for the community</p>
      </footer>
    </div>
  );
}
