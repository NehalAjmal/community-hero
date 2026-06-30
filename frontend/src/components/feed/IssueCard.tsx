import { formatDistanceToNow } from 'date-fns';
import { Link } from 'react-router-dom';

interface IssueCardProps {
  issue: any;
}

export default function IssueCard({ issue }: IssueCardProps) {
  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'low': return 'bg-[#10B981] text-gray-900 border-gray-900 shadow-[1px_1px_0px_0px_rgba(17,24,39,1)]';
      case 'medium': return 'bg-[#FBBF24] text-gray-900 border-gray-900 shadow-[1px_1px_0px_0px_rgba(17,24,39,1)]';
      case 'high': return 'bg-[#F97316] text-white border-gray-900 shadow-[1px_1px_0px_0px_rgba(17,24,39,1)]';
      case 'critical': return 'bg-[#EF4444] text-white border-gray-900 shadow-[1px_1px_0px_0px_rgba(17,24,39,1)]';
      default: return 'bg-gray-100 text-gray-900 border-gray-900';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'reported': return 'bg-gray-100 text-gray-900 border-gray-900 shadow-[1px_1px_0px_0px_rgba(17,24,39,1)]';
      case 'verified': return 'bg-[#3B82F6] text-white border-gray-900 shadow-[1px_1px_0px_0px_rgba(17,24,39,1)]';
      case 'in_progress': return 'bg-[#A855F7] text-white border-gray-900 shadow-[1px_1px_0px_0px_rgba(17,24,39,1)]';
      case 'resolved': return 'bg-[#10B981] text-gray-900 border-gray-900 shadow-[1px_1px_0px_0px_rgba(17,24,39,1)]';
      default: return 'bg-gray-100 text-gray-900 border-gray-900';
    }
  };

  return (
    <div className="card-neo mb-2 flex cursor-pointer hover:-translate-y-1 hover:shadow-[6px_6px_0px_0px_rgba(17,24,39,1)] overflow-hidden bg-white">
      {/* Left Voting Column */}
      <div className="w-14 bg-[#FAFAF8] flex flex-col items-center py-4 border-r-2 border-gray-900">
        <button className="text-gray-900 hover:scale-125 transition-transform p-1 rounded-full bg-white border-2 border-gray-900 shadow-[1px_1px_0px_0px_rgba(17,24,39,1)] active:translate-y-0.5 active:shadow-none">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="3"><path strokeLinecap="round" strokeLinejoin="round" d="M5 15l7-7 7 7" /></svg>
        </button>
        <span className="text-sm font-black text-gray-900 my-2">{issue.verifications_count}</span>
        <button className="text-gray-900 hover:scale-125 transition-transform p-1 rounded-full bg-white border-2 border-gray-900 shadow-[1px_1px_0px_0px_rgba(17,24,39,1)] active:translate-y-0.5 active:shadow-none">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="3"><path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" /></svg>
        </button>
      </div>

      {/* Main Content */}
      <Link to={`/issues/${issue.id}`} className="flex-1 p-4 sm:p-5 flex flex-col">
        <div className="flex items-center text-xs font-bold text-gray-600 mb-2 space-x-2">
          <span className="bg-gray-100 px-2 py-0.5 rounded border border-gray-900 shadow-[1px_1px_0px_0px_rgba(17,24,39,1)] text-gray-900">c/{issue.category.replace('_', '')}</span>
          <span>•</span>
          <span>u/{issue.profiles?.username || 'unknown'}</span>
          <span className="hidden sm:inline">•</span>
          <span className="hidden sm:inline">{formatDistanceToNow(new Date(issue.created_at), { addSuffix: true })}</span>
        </div>

        <h3 className="text-xl font-black text-gray-900 mb-3 leading-tight">{issue.title}</h3>
        
        <div className="flex space-x-2 mb-4">
          <span className={`px-2 py-0.5 rounded-lg text-[10px] font-black uppercase border-2 ${getSeverityColor(issue.severity)}`}>
            {issue.severity}
          </span>
          <span className={`px-2 py-0.5 rounded-lg text-[10px] font-black uppercase border-2 ${getStatusColor(issue.status)}`}>
            {issue.status.replace('_', ' ')}
          </span>
        </div>

        {issue.image_urls && issue.image_urls.length > 0 && (
          <div className="mt-2 mb-4 rounded-xl overflow-hidden max-h-[350px] border-2 border-gray-900 shadow-[2px_2px_0px_0px_rgba(17,24,39,1)]">
            <img 
              src={issue.image_urls[0]} 
              alt={issue.title}
              className="w-full h-full object-cover max-h-[350px]"
            />
          </div>
        )}

        <div className="flex items-center space-x-3 text-sm font-black text-gray-900 mt-auto pt-2">
          <div className="flex items-center hover:bg-[#FBBF24] border-2 border-transparent hover:border-gray-900 hover:shadow-[2px_2px_0px_0px_rgba(17,24,39,1)] transition-all px-2 py-1.5 rounded-lg cursor-pointer">
            <svg className="w-5 h-5 mr-1.5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" /></svg>
            {issue.comments_count || 0}
          </div>
          <div className="flex items-center hover:bg-[#10B981] border-2 border-transparent hover:border-gray-900 hover:shadow-[2px_2px_0px_0px_rgba(17,24,39,1)] transition-all px-2 py-1.5 rounded-lg cursor-pointer">
            <svg className="w-5 h-5 mr-1.5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" /></svg>
            Share
          </div>
          <div className="flex flex-1 items-center justify-end text-xs text-gray-500 font-bold truncate pl-2">
            <svg className="w-4 h-4 mr-1 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
            <span className="truncate">{issue.location_address ? issue.location_address.split(',')[0] : 'Unknown location'}</span>
          </div>
        </div>
      </Link>
    </div>
  );
}
