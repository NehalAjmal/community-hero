import { useEffect, useState } from 'react';
import Navbar from '../components/layout/Navbar';
import { SkeletonRow } from '../components/common/Skeleton';
import { getLeaderboard } from '../api/users';
import toast from 'react-hot-toast';

export default function Leaderboard() {
  const [leaders, setLeaders] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchLeaderboard = async () => {
      try {
        const res = await getLeaderboard();
        setLeaders(res.data);
      } catch {
        toast.error('Failed to load leaderboard');
      } finally {
        setIsLoading(false);
      }
    };
    fetchLeaderboard();
  }, []);

  return (
    <div className="min-h-screen bg-[#FAFAF8] pb-12">
      <Navbar />
      
      <main className="max-w-[800px] mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="card-neo overflow-hidden">
          <div className="p-8 border-b-4 border-gray-900 bg-[#FBBF24] text-center">
            <h1 className="text-4xl font-black text-gray-900 uppercase tracking-tighter">Leaderboard</h1>
            <p className="text-base font-bold text-gray-900 mt-2">
              Top heroes making a difference in our community
            </p>
          </div>

          {isLoading ? (
            <div className="divide-y-2 divide-gray-900">
              {[1, 2, 3, 4, 5].map(i => <SkeletonRow key={i} />)}
            </div>
          ) : (
            <div className="divide-y-2 divide-gray-900">
              {leaders.map((user, index) => (
                <div key={user.id} className={`flex items-center p-4 sm:p-6 transition-colors ${index === 0 ? 'bg-yellow-50' : index === 1 ? 'bg-gray-100' : index === 2 ? 'bg-orange-50' : 'bg-white hover:bg-gray-50'}`}>
                  <div className={`flex-shrink-0 flex items-center justify-center w-12 h-12 rounded-xl font-black text-lg border-2 border-gray-900 shadow-[2px_2px_0px_0px_rgba(17,24,39,1)] mr-6 ${index === 0 ? 'bg-[#FBBF24]' : index === 1 ? 'bg-gray-300' : index === 2 ? 'bg-[#F59E0B]' : 'bg-white'}`}>
                    {index === 0 ? <svg className="w-6 h-6 text-gray-900" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg> : 
                     index === 1 ? <svg className="w-6 h-6 text-gray-900" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg> : 
                     index === 2 ? <svg className="w-6 h-6 text-gray-900" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg> : 
                     index + 1}
                  </div>
                  
                  <img 
                    className="h-12 w-12 rounded-xl object-cover border-2 border-gray-900 shadow-[2px_2px_0px_0px_rgba(17,24,39,1)] bg-white"
                    src={user.avatar_url || `https://ui-avatars.com/api/?name=${user.username}&background=0D8ABC&color=fff`} 
                    alt={user.username}
                  />
                  
                  <div className="ml-5 flex-1">
                    <h3 className="text-xl font-black text-gray-900 uppercase tracking-tight">{user.full_name}</h3>
                    <p className="text-sm font-bold text-gray-500">u/{user.username}</p>
                  </div>
                  
                  <div className="text-right flex flex-col items-end">
                    <div className="text-2xl font-black text-[#3B82F6]">{user.points} <span className="text-sm text-gray-900">PTS</span></div>
                    <div className="text-xs font-bold text-gray-500 mt-1 flex space-x-2 uppercase">
                      <span>{user.reports_count} reports</span>
                      <span>•</span>
                      <span>{user.verifications_count} verified</span>
                    </div>
                  </div>
                </div>
              ))}
              
              {leaders.length === 0 && (
                <div className="text-center py-16 font-bold text-gray-500">No heroes found on the leaderboard yet.</div>
              )}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
