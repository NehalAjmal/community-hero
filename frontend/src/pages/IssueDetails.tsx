import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import { SkeletonIssueDetails } from '../components/common/Skeleton';
import Button from '../components/common/Button';
import { getIssueById, verifyIssue } from '../api/issues';
import { useAuth } from '../hooks/useAuth';
import toast from 'react-hot-toast';
import { formatDistanceToNow } from 'date-fns';

export default function IssueDetails() {
  const { id } = useParams<{ id: string }>();
  const [issue, setIssue] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isVerifying, setIsVerifying] = useState(false);
  const { user } = useAuth();

  useEffect(() => {
    const fetchIssue = async () => {
      try {
        if (!id) return;
        const res = await getIssueById(id);
        setIssue(res.data);
      } catch {
        toast.error('Failed to load issue details');
      } finally {
        setIsLoading(false);
      }
    };
    fetchIssue();
  }, [id]);

  const handleVerify = async () => {
    if (!user) {
      toast.error('Please log in to verify issues');
      return;
    }
    if (!id) return;
    
    setIsVerifying(true);
    try {
      await verifyIssue(id);
      toast.success('Issue verified successfully! +10 Points');
      const res = await getIssueById(id);
      setIssue(res.data);
    } catch (error: any) {
      toast.error(error.response?.data?.detail || 'Failed to verify issue');
    } finally {
      setIsVerifying(false);
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'low': return 'bg-[#10B981] text-gray-900 border-gray-900 shadow-[2px_2px_0px_0px_rgba(17,24,39,1)]';
      case 'medium': return 'bg-[#FBBF24] text-gray-900 border-gray-900 shadow-[2px_2px_0px_0px_rgba(17,24,39,1)]';
      case 'high': return 'bg-[#F97316] text-white border-gray-900 shadow-[2px_2px_0px_0px_rgba(17,24,39,1)]';
      case 'critical': return 'bg-[#EF4444] text-white border-gray-900 shadow-[2px_2px_0px_0px_rgba(17,24,39,1)]';
      default: return 'bg-gray-100 text-gray-900 border-gray-900';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'reported': return 'bg-gray-100 text-gray-900 border-gray-900 shadow-[2px_2px_0px_0px_rgba(17,24,39,1)]';
      case 'verified': return 'bg-[#3B82F6] text-white border-gray-900 shadow-[2px_2px_0px_0px_rgba(17,24,39,1)]';
      case 'in_progress': return 'bg-[#A855F7] text-white border-gray-900 shadow-[2px_2px_0px_0px_rgba(17,24,39,1)]';
      case 'resolved': return 'bg-[#10B981] text-gray-900 border-gray-900 shadow-[2px_2px_0px_0px_rgba(17,24,39,1)]';
      default: return 'bg-gray-100 text-gray-900 border-gray-900';
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#FAFAF8]">
        <Navbar />
        <SkeletonIssueDetails />
      </div>
    );
  }

  if (!issue) {
    return (
      <div className="min-h-screen bg-[#FAFAF8]">
        <Navbar />
        <div className="max-w-[800px] mx-auto py-16 px-4 text-center">
          <h2 className="text-3xl font-black text-gray-900 uppercase">Issue Not Found</h2>
          <p className="text-gray-500 mt-2 font-bold mb-8">The issue you're looking for doesn't exist or has been removed.</p>
          <Link to="/home"><Button variant="primary" className="px-8 py-3">Back to Home</Button></Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAFAF8] pb-20">
      <Navbar />
      
      <main className="max-w-[1000px] mx-auto py-8 px-4 sm:px-6 lg:px-8">
        <Link to="/home" className="inline-flex items-center text-sm font-black text-gray-900 hover:-translate-x-1 transition-transform mb-6 bg-white border-2 border-gray-900 px-4 py-2 rounded-xl shadow-[2px_2px_0px_0px_rgba(17,24,39,1)]">
          <svg className="w-5 h-5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="3"><path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
          BACK
        </Link>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <div className="card-neo overflow-hidden bg-white">
              <div className="p-6 sm:p-8">
                <div className="flex items-center text-sm font-black text-gray-600 mb-4 space-x-2">
                  <span className="bg-gray-100 px-3 py-1 rounded-lg border-2 border-gray-900 shadow-[2px_2px_0px_0px_rgba(17,24,39,1)] text-gray-900">c/{issue.category.replace('_', '')}</span>
                  <span>•</span>
                  <span>Posted by u/{issue.profiles?.username || 'unknown'}</span>
                  <span>•</span>
                  <span>{formatDistanceToNow(new Date(issue.created_at), { addSuffix: true })}</span>
                </div>

                <h1 className="text-3xl sm:text-4xl font-black text-gray-900 mb-6 leading-tight">{issue.title}</h1>
                
                <div className="flex flex-wrap gap-3 mb-8">
                  <span className={`px-4 py-1.5 rounded-xl text-xs font-black uppercase border-2 ${getSeverityColor(issue.severity)}`}>
                    Severity: {issue.severity}
                  </span>
                  <span className={`px-4 py-1.5 rounded-xl text-xs font-black uppercase border-2 ${getStatusColor(issue.status)}`}>
                    Status: {issue.status.replace('_', ' ')}
                  </span>
                </div>

                <div className="prose prose-lg max-w-none mb-8 text-gray-700 font-medium leading-relaxed border-l-4 border-gray-900 pl-4 bg-gray-50 py-2 rounded-r-xl">
                  {issue.description}
                </div>

                {issue.image_urls && issue.image_urls.length > 0 && (
                  <div className="space-y-4">
                    <h3 className="text-lg font-black text-gray-900 uppercase tracking-tight">Photos</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {issue.image_urls.map((url: string, idx: number) => (
                        <div key={idx} className="rounded-xl overflow-hidden border-4 border-gray-900 shadow-[4px_4px_0px_0px_rgba(17,24,39,1)]">
                          <img src={url} alt={`Issue attachment ${idx + 1}`} className="w-full h-auto object-cover" />
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
              
              <div className="bg-gray-50 p-6 sm:p-8 border-t-4 border-gray-900 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center space-x-3 text-gray-900 font-black">
                  <button className="hover:scale-110 transition-transform p-2 rounded-full bg-white border-2 border-gray-900 shadow-[2px_2px_0px_0px_rgba(17,24,39,1)] active:translate-y-1 active:shadow-none">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="3"><path strokeLinecap="round" strokeLinejoin="round" d="M5 15l7-7 7 7" /></svg>
                  </button>
                  <span className="text-xl">{issue.verifications_count} Verifications</span>
                </div>
                
                <Button 
                  onClick={handleVerify} 
                  disabled={isVerifying || issue.status === 'resolved'}
                  className="w-full sm:w-auto px-8 py-3 text-lg"
                  variant="primary"
                >
                  {isVerifying ? 'Verifying...' : 'Verify Issue'}
                </Button>
              </div>
            </div>
            
            {/* Comments Section placeholder */}
            <div className="card-neo p-6 sm:p-8 bg-white">
              <h3 className="text-2xl font-black text-gray-900 mb-6 uppercase tracking-tight">Discussion</h3>
              <div className="text-center py-10 border-4 border-dashed border-gray-300 rounded-xl">
                <p className="text-gray-500 font-bold uppercase tracking-wider">Comments coming soon</p>
              </div>
            </div>
          </div>

          <div className="space-y-8">
            <div className="card-neo p-6 bg-white">
              <h3 className="text-xl font-black text-gray-900 mb-4 uppercase tracking-tight">Location Details</h3>
              <div className="flex items-start">
                <div className="mt-1 bg-[#FBBF24] p-2 rounded-xl border-2 border-gray-900 shadow-[2px_2px_0px_0px_rgba(17,24,39,1)] mr-3">
                  <svg className="w-6 h-6 text-gray-900" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2.5"><path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                </div>
                <div>
                  <p className="text-base font-black text-gray-900">{issue.location_address || 'Address not available'}</p>
                  <div className="mt-4 h-48 bg-gray-200 rounded-xl border-2 border-gray-900 shadow-[inset_0_2px_4px_rgba(0,0,0,0.1)] flex items-center justify-center overflow-hidden relative">
                    <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-30"></div>
                    <p className="text-xs font-bold text-gray-500 uppercase tracking-widest relative z-10">Map View (Coming Soon)</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="card-neo p-6 bg-[#3B82F6] text-white">
              <h3 className="text-xl font-black mb-4 uppercase tracking-tight text-white">About the Reporter</h3>
              <div className="flex items-center">
                <img 
                  className="h-14 w-14 rounded-xl object-cover border-4 border-gray-900 shadow-[4px_4px_0px_0px_rgba(17,24,39,1)] bg-white"
                  src={issue.profiles?.avatar_url || `https://ui-avatars.com/api/?name=${issue.profiles?.username}&background=fff&color=000`} 
                  alt={issue.profiles?.username}
                />
                <div className="ml-4">
                  <p className="text-lg font-black text-white">{issue.profiles?.full_name}</p>
                  <p className="text-sm font-bold text-blue-200">u/{issue.profiles?.username}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
