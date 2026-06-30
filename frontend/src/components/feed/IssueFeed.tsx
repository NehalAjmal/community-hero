import { useEffect, useState } from 'react';
import IssueCard from './IssueCard';
import { getIssues } from '../../api/issues';
import { SkeletonCard } from '../common/Skeleton';

export default function IssueFeed({ category }: { category?: string }) {
  const [issues, setIssues] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchIssues = async () => {
      try {
        const res = await getIssues();
        let fetchedIssues = res.data;
        if (category) {
          fetchedIssues = fetchedIssues.filter((i: any) => i.category === category);
        }
        setIssues(fetchedIssues);
      } catch (err: any) {
        setError(err.message || 'Failed to load issues');
      } finally {
        setIsLoading(false);
      }
    };
    fetchIssues();
  }, [category]);

  if (isLoading) {
    return (
      <div className="flex flex-col space-y-4">
        {[1, 2, 3].map(i => <SkeletonCard key={i} />)}
      </div>
    );
  }

  if (error) {
    return <div className="text-center py-12 text-red-600">{error}</div>;
  }

  if (issues.length === 0) {
    return (
      <div className="text-center py-12 bg-white rounded-xl shadow-sm border border-gray-100">
        <h3 className="text-lg font-medium text-gray-900">No issues found</h3>
        <p className="mt-1 text-gray-500">Try changing your filters or be the first to report an issue!</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col space-y-4">
      {issues.map(issue => (
        <IssueCard key={issue.id} issue={issue} />
      ))}
    </div>
  );
}
