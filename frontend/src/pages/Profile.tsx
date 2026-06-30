import { useEffect, useState } from 'react';
import Navbar from '../components/layout/Navbar';
import Spinner from '../components/common/Spinner.tsx';
import LevelProgressBar from '../components/gamification/LevelProgressBar';
import { useAuth } from '../hooks/useAuth';
import { getMyPoints } from '../api/users';
import { formatDistanceToNow } from 'date-fns';

export default function Profile() {
  const { user } = useAuth();
  const [history, setHistory] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const res = await getMyPoints();
        setHistory(res.data);
      } catch {
        // ignore errors for points history
      } finally {
        setIsLoading(false);
      }
    };
    fetchHistory();
  }, []);

  if (!user) return null;

  return (
    <div className="min-h-screen bg-[#FAFAF8] pb-12">
      <Navbar />
      
      <main className="max-w-[800px] mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="card-neo overflow-hidden mb-8">
          <div className="bg-[#A855F7] h-32 border-b-4 border-gray-900 relative">
            <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#000_1px,transparent_1px)] [background-size:16px_16px]"></div>
          </div>
          <div className="px-6 sm:px-10 pb-8">
            <div className="-mt-16 mb-4 relative z-10">
              <img 
                className="w-32 h-32 rounded-2xl border-4 border-gray-900 shadow-[4px_4px_0px_0px_rgba(17,24,39,1)] object-cover bg-white"
                src={user.avatar_url || `https://ui-avatars.com/api/?name=${user.username}&background=0D8ABC&color=fff&size=256`} 
                alt={user.username}
              />
            </div>
            
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div>
                <h1 className="text-3xl font-black text-gray-900 uppercase tracking-tighter">{user.full_name}</h1>
                <p className="text-gray-600 font-bold mt-1">u/{user.username} {user.city ? `• ${user.city}` : ''}</p>
              </div>
              <div className="bg-[#FBBF24] border-2 border-gray-900 shadow-[2px_2px_0px_0px_rgba(17,24,39,1)] text-gray-900 text-base font-black px-4 py-2 rounded-xl flex items-center uppercase tracking-wider">
                <svg className="w-5 h-5 mr-2 text-gray-900" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg> 
                {user.points || 0} PTS
              </div>
            </div>
            
            <div className="mt-8">
              <LevelProgressBar points={user.points || 0} />
            </div>

            <div className="mt-8 flex space-x-6">
              <div className="flex items-center">
                <span className="font-black text-xl text-gray-900 mr-2">{user.reports_count || 0}</span>
                <span className="text-sm font-bold text-gray-500 uppercase tracking-wider">Posts</span>
              </div>
              <div className="flex items-center">
                <span className="font-black text-xl text-gray-900 mr-2">{user.verifications_count || 0}</span>
                <span className="text-sm font-bold text-gray-500 uppercase tracking-wider">Verifications</span>
              </div>
            </div>
          </div>
        </div>

        <div className="card-neo overflow-hidden">
          <div className="p-6 border-b-4 border-gray-900 bg-gray-50">
            <h2 className="text-xl font-black text-gray-900 uppercase tracking-tighter">Recent Activity</h2>
          </div>
          {isLoading ? (
            <div className="flex justify-center py-12"><Spinner className="w-10 h-10 text-gray-900" /></div>
          ) : (
            <ul className="divide-y-2 divide-gray-900">
              {history.map(tx => (
                <li key={tx.id} className="p-5 flex items-center justify-between hover:bg-gray-50 transition-colors">
                  <div>
                    <p className="text-base font-black text-gray-900 uppercase">
                      {tx.action.replace(/_/g, ' ')}
                    </p>
                    <p className="text-xs font-bold text-gray-500 mt-1 uppercase tracking-wider">
                      {formatDistanceToNow(new Date(tx.created_at), { addSuffix: true })}
                    </p>
                  </div>
                  <div className="text-lg font-black text-[#10B981] bg-[#D1FAE5] border-2 border-gray-900 shadow-[2px_2px_0px_0px_rgba(17,24,39,1)] px-3 py-1 rounded-lg">
                    +{tx.points}
                  </div>
                </li>
              ))}
              {history.length === 0 && (
                <li className="p-10 text-center font-bold text-gray-500 uppercase tracking-wider">No recent activity yet. Go report or verify some issues!</li>
              )}
            </ul>
          )}
        </div>
      </main>
    </div>
  );
}
