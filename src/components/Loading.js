import { LoaderFill } from '@phyoofficial/phyo-icon-library';

export function Spinner({ size = 'md' }) {
  const sizes = { sm: 'w-4 h-4', md: 'w-8 h-8', lg: 'w-12 h-12' };
  return <LoaderFill className={`${sizes[size]} animate-spin text-violet-600`} />;
}

export function PageLoading() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50">
      <div className="flex flex-col items-center gap-4">
        <LoaderFill className="w-12 h-12 animate-spin text-violet-600" />
        <p className="text-gray-500 text-sm">Loading...</p>
      </div>
    </div>
  );
}

export function CardSkeleton() {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 animate-pulse">
      <div className="flex items-center gap-4 mb-4">
        <div className="w-12 h-12 bg-gray-200 rounded-full" />
        <div className="flex-1">
          <div className="h-4 bg-gray-200 rounded-lg w-1/2 mb-2" />
          <div className="h-3 bg-gray-200 rounded-lg w-1/3" />
        </div>
      </div>
      <div className="space-y-2">
        <div className="h-3 bg-gray-200 rounded-lg" />
        <div className="h-3 bg-gray-200 rounded-lg w-5/6" />
      </div>
    </div>
  );
}

export default function Loading() {
  return <PageLoading />;
}
