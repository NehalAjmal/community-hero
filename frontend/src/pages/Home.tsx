import { Navigate, Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import Navbar from '../components/layout/Navbar';
import IssueFeed from '../components/feed/IssueFeed';
import Button from '../components/common/Button';
import { useAuth } from '../hooks/useAuth';
import { getStats } from '../api/stats';

export default function Home() {
  const { user } = useAuth();
  const [stats, setStats] = useState({ total_users: 0, total_issues: 0, verified_issues: 0 });
  const [category, setCategory] = useState<string | undefined>(undefined);

  useEffect(() => {
    getStats().then(res => setStats(res.data)).catch(() => {});
  }, []);

  if (!user) {
    return <Navigate to="/login" />;
  }

  return (
    <div className="min-h-screen bg-[#FAFAF8]">
      <Navbar />
      
      <main className="max-w-[1200px] mx-auto py-6 px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Main Feed Column */}
          <div className="flex-1 w-full lg:w-2/3">
            <IssueFeed category={category} />
          </div>

          {/* Sidebar Column */}
          <div className="hidden lg:block w-80 flex-shrink-0 space-y-4">
            {/* Community Hero About Widget */}
            <div className="card-neo overflow-hidden">
              <div className="bg-[#3B82F6] h-12 w-full border-b-2 border-gray-900"></div>
              <div className="p-5 relative">
                <div className="w-14 h-14 bg-[#FBBF24] border-2 border-gray-900 rounded-xl absolute -top-7 flex items-center justify-center shadow-[2px_2px_0px_0px_rgba(17,24,39,1)]">
                  <svg className="w-7 h-7 text-gray-900" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
                </div>
                <h2 className="mt-6 text-xl font-black text-gray-900 uppercase tracking-tight">r/CommunityHero</h2>
                <p className="text-sm font-bold text-gray-600 mt-2 leading-snug">
                  The AI-powered platform to report, verify, and resolve local infrastructure issues. Your city, your voice.
                </p>
                <div className="mt-5 pt-4 border-t-2 border-gray-900/10">
                  <div className="flex justify-between text-base">
                    <div className="font-black text-gray-900">{stats.total_users || 0}</div>
                    <div className="font-black text-[#10B981]">● {stats.total_issues || 0}</div>
                  </div>
                  <div className="flex justify-between text-xs font-bold text-gray-500 mt-0.5 uppercase tracking-wide">
                    <div>Heroes</div>
                    <div>Issues</div>
                  </div>
                </div>
                <Link to="/report" className="block mt-5">
                  <Button className="w-full py-3" variant="primary">Create Post</Button>
                </Link>
              </div>
            </div>

            {/* Quick Links Widget */}
            <div className="card-neo p-5">
              <h3 className="text-sm font-black text-gray-900 mb-4 uppercase tracking-wider">Filter by Category</h3>
              <div className="space-y-2">
                <div 
                  onClick={() => setCategory(undefined)}
                  className={`flex items-center text-sm p-3 rounded-xl cursor-pointer transition-colors border-2 ${!category ? 'bg-[#3B82F6] text-white border-gray-900 shadow-[2px_2px_0px_0px_rgba(17,24,39,1)] font-black' : 'border-transparent text-gray-700 hover:bg-gray-100 font-bold'}`}>
                  <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={!category ? "3" : "2"}><path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 10h16M4 14h16M4 18h16" /></svg> All
                </div>
                <div 
                  onClick={() => setCategory('pothole')}
                  className={`flex items-center text-sm p-3 rounded-xl cursor-pointer transition-colors border-2 ${category === 'pothole' ? 'bg-[#3B82F6] text-white border-gray-900 shadow-[2px_2px_0px_0px_rgba(17,24,39,1)] font-black' : 'border-transparent text-gray-700 hover:bg-gray-100 font-bold'}`}>
                  <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={category === 'pothole' ? "3" : "2"}><path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg> Potholes
                </div>
                <div 
                  onClick={() => setCategory('streetlight')}
                  className={`flex items-center text-sm p-3 rounded-xl cursor-pointer transition-colors border-2 ${category === 'streetlight' ? 'bg-[#3B82F6] text-white border-gray-900 shadow-[2px_2px_0px_0px_rgba(17,24,39,1)] font-black' : 'border-transparent text-gray-700 hover:bg-gray-100 font-bold'}`}>
                  <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={category === 'streetlight' ? "3" : "2"}><path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" /></svg> Streetlights
                </div>
                <div 
                  onClick={() => setCategory('trash_litter')}
                  className={`flex items-center text-sm p-3 rounded-xl cursor-pointer transition-colors border-2 ${category === 'trash_litter' ? 'bg-[#3B82F6] text-white border-gray-900 shadow-[2px_2px_0px_0px_rgba(17,24,39,1)] font-black' : 'border-transparent text-gray-700 hover:bg-gray-100 font-bold'}`}>
                  <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={category === 'trash_litter' ? "3" : "2"}><path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg> Trash/Litter
                </div>
                <div 
                  onClick={() => setCategory('infrastructure')}
                  className={`flex items-center text-sm p-3 rounded-xl cursor-pointer transition-colors border-2 ${category === 'infrastructure' ? 'bg-[#3B82F6] text-white border-gray-900 shadow-[2px_2px_0px_0px_rgba(17,24,39,1)] font-black' : 'border-transparent text-gray-700 hover:bg-gray-100 font-bold'}`}>
                  <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={category === 'infrastructure' ? "3" : "2"}><path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg> Infrastructure
                </div>
              </div>
            </div>

          </div>
        </div>
      </main>
    </div>
  );
}
