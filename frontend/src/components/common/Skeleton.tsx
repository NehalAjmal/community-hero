import { clsx } from 'clsx';

interface SkeletonProps {
  className?: string;
}

export function Skeleton({ className }: SkeletonProps) {
  return (
    <div 
      className={clsx(
        'animate-pulse bg-gray-200 border-2 border-gray-300 rounded-xl',
        className
      )} 
    />
  );
}

export function SkeletonCard() {
  return (
    <div className="card-neo p-6 bg-white space-y-4">
      <div className="flex items-center space-x-3 mb-4">
        <Skeleton className="w-12 h-12 rounded-xl" />
        <div className="space-y-2 flex-1">
          <Skeleton className="h-4 w-1/4" />
          <Skeleton className="h-3 w-1/3" />
        </div>
      </div>
      <Skeleton className="h-6 w-3/4 mb-4" />
      <Skeleton className="h-48 w-full rounded-xl mb-4" />
      <div className="flex gap-2">
        <Skeleton className="h-8 w-20" />
        <Skeleton className="h-8 w-24" />
      </div>
    </div>
  );
}

export function SkeletonRow() {
  return (
    <div className="flex items-center p-4 sm:p-6 bg-white border-b-2 border-gray-100">
      <Skeleton className="w-12 h-12 rounded-xl mr-6 flex-shrink-0 border-gray-200" />
      <Skeleton className="h-12 w-12 rounded-xl mr-5 flex-shrink-0 border-gray-200" />
      <div className="flex-1 space-y-2">
        <Skeleton className="h-5 w-1/3" />
        <Skeleton className="h-4 w-1/4" />
      </div>
      <Skeleton className="h-8 w-16 rounded-lg ml-4" />
    </div>
  );
}

export function SkeletonIssueDetails() {
  return (
    <div className="max-w-[1000px] mx-auto py-8 px-4 sm:px-6 lg:px-8">
      <Skeleton className="w-24 h-10 rounded-xl mb-6 border-gray-900" />
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <div className="card-neo p-8 bg-white space-y-6">
            <div className="flex items-center space-x-2">
              <Skeleton className="w-16 h-6 border-gray-900" />
              <Skeleton className="w-32 h-6" />
            </div>
            <Skeleton className="w-3/4 h-12" />
            <div className="flex gap-3">
              <Skeleton className="w-24 h-8 border-gray-900" />
              <Skeleton className="w-24 h-8 border-gray-900" />
            </div>
            <div className="space-y-3">
              <Skeleton className="w-full h-6" />
              <Skeleton className="w-full h-6" />
              <Skeleton className="w-2/3 h-6" />
            </div>
            <Skeleton className="w-full h-64 border-gray-900" />
          </div>
        </div>
        
        <div className="space-y-8">
          <div className="card-neo p-6 bg-white">
            <Skeleton className="w-1/2 h-6 mb-4" />
            <Skeleton className="w-full h-48 border-gray-900" />
          </div>
          <div className="card-neo p-6 bg-white">
            <Skeleton className="w-1/2 h-6 mb-4" />
            <div className="flex items-center space-x-4">
              <Skeleton className="w-14 h-14 rounded-xl border-gray-900" />
              <div className="space-y-2 flex-1">
                <Skeleton className="w-3/4 h-5" />
                <Skeleton className="w-1/2 h-4" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
