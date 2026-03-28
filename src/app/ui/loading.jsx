import { ArrowPathIcon } from '@heroicons/react/24/outline';

export default function Loading() {
  return (
    <div className="flex min-h-[60vh] w-full items-center justify-center">
      <div className="flex items-center gap-3 rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm text-gray-600 shadow-sm">
        <ArrowPathIcon className="h-5 w-5 animate-spin text-blue-600" />
        <span>Loading page...</span>
      </div>
    </div>
  );
}
