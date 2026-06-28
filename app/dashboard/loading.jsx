export default function DashboardLoading() {
  return (
    <div className="space-y-6 animate-pulse">
      {/* Header Skeleton */}
      <div>
        <div className="h-8 w-64 bg-gray-200 rounded-md"></div>
        <div className="h-4 w-48 bg-gray-200 rounded-md mt-2"></div>
      </div>

      {/* Stats Cards Skeleton */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[1, 2, 3].map((i) => (
          <div key={i} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <div className="h-4 w-24 bg-gray-200 rounded-md"></div>
            <div className="h-8 w-16 bg-gray-200 rounded-md mt-4"></div>
          </div>
        ))}
      </div>

      {/* Table Skeleton */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden mt-8 p-6">
        <div className="h-6 w-48 bg-gray-200 rounded-md mb-6"></div>
        <div className="space-y-4">
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="flex gap-4 border-b border-gray-50 pb-4">
              <div className="h-4 w-1/3 bg-gray-200 rounded-md"></div>
              <div className="h-4 w-1/3 bg-gray-200 rounded-md"></div>
              <div className="h-4 w-1/3 bg-gray-200 rounded-md"></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}