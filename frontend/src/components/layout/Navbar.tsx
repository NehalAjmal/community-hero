import { Link } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import Button from '../common/Button';

export default function Navbar() {
  const { user, logout } = useAuth();

  return (
    <div className="pt-4 px-4 sm:px-6 lg:px-8 max-w-[1600px] mx-auto relative z-50">
      <nav className="card-neo px-6 h-16 flex items-center justify-between">
        <div className="flex-shrink-0 flex items-center">
          <Link to={user ? "/home" : "/"} className="text-2xl font-black text-gray-900 tracking-tighter flex items-center hover:-translate-y-0.5 transition-transform">
            <div className="w-10 h-10 bg-[#FBBF24] border-2 border-gray-900 rounded-xl flex items-center justify-center mr-3 shadow-[2px_2px_0px_0px_rgba(17,24,39,1)]">
              <svg className="w-6 h-6 text-gray-900" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
            </div>
            <span className="hidden sm:block">CommunityHero</span>
          </Link>
        </div>
        
        <div className="flex-1 max-w-xl px-8 hidden md:flex">
          <div className="w-full relative">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <svg className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <input 
              type="text" 
              className="block w-full pl-12 pr-4 py-2 border-2 border-gray-900 rounded-xl font-bold bg-[#FAFAF8] text-gray-900 placeholder-gray-400 focus:outline-none focus:bg-white focus:shadow-[2px_2px_0px_0px_rgba(17,24,39,1)] transition-all" 
              placeholder="Search..." 
            />
          </div>
        </div>

        <div className="flex items-center space-x-5">
          {user ? (
            <>
              <Link to="/home" className="text-gray-900 hover:-translate-y-1 transition-transform" title="Home">
                <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>
              </Link>
              <Link to="/leaderboard" className="text-gray-900 hover:-translate-y-1 transition-transform" title="Leaderboard">
                <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>
              </Link>
              
              <div className="hidden lg:flex items-center space-x-2 border-2 border-gray-900 bg-[#FBBF24] px-4 py-1.5 rounded-xl shadow-[2px_2px_0px_0px_rgba(17,24,39,1)] cursor-default">
                <svg className="w-5 h-5 text-gray-900" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                <span className="text-sm font-black text-gray-900">{user.points || 0}</span>
              </div>

              <Link to="/profile" className="hover:-translate-y-1 transition-transform">
                <img 
                  className="h-10 w-10 rounded-xl object-cover border-2 border-gray-900 shadow-[2px_2px_0px_0px_rgba(17,24,39,1)] bg-white" 
                  src={user.avatar_url || `https://ui-avatars.com/api/?name=${user.username}&background=0D8ABC&color=fff`} 
                  alt={user.username} 
                />
              </Link>

              <button onClick={() => logout()} className="text-gray-900 hover:-translate-y-1 transition-transform ml-2" title="Logout">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2.5"><path strokeLinecap="round" strokeLinejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" /></svg>
              </button>
            </>
          ) : (
            <>
              <Link to="/login"><Button variant="outline" className="px-5 py-2 text-sm">Log In</Button></Link>
              <Link to="/register"><Button className="px-5 py-2 text-sm">Sign Up</Button></Link>
            </>
          )}
        </div>
      </nav>
    </div>
  );
}
