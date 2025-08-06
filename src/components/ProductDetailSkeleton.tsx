import Header from "@/components/Header";

export default function ProductDetailSkeleton() {
  return (
    <>
      <Header />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Skeleton Back Button */}
        <div className="mb-6">
          <div className="h-6 bg-gray-300 rounded w-32 animate-pulse"></div>
        </div>

        <div className="animate-pulse">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Product Image Skeleton */}
            <div className="bg-white rounded-lg shadow-sm overflow-hidden">
              <div className="aspect-square bg-gray-300"></div>
            </div>

            {/* Product Info Skeleton */}
            <div className="space-y-6">
              {/* Category and Title */}
              <div className="space-y-2">
                <div className="h-4 bg-gray-300 rounded w-24"></div>
                <div className="h-8 bg-gray-300 rounded w-3/4"></div>
              </div>

              {/* Rating */}
              <div className="flex items-center space-x-2">
                <div className="flex space-x-1">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <div
                      key={index}
                      className="h-5 w-5 bg-gray-300 rounded"
                    ></div>
                  ))}
                </div>
                <div className="h-4 bg-gray-300 rounded w-32"></div>
              </div>

              {/* Price */}
              <div className="h-8 bg-gray-300 rounded w-24"></div>

              {/* Description */}
              <div className="space-y-2">
                <div className="h-6 bg-gray-300 rounded w-24"></div>
                <div className="space-y-2">
                  <div className="h-4 bg-gray-300 rounded w-full"></div>
                  <div className="h-4 bg-gray-300 rounded w-full"></div>
                  <div className="h-4 bg-gray-300 rounded w-3/4"></div>
                </div>
              </div>

              {/* Quantity and Stock */}
              <div className="space-y-4">
                <div className="flex items-center space-x-4">
                  <div className="h-4 bg-gray-300 rounded w-16"></div>
                  <div className="h-10 bg-gray-300 rounded w-20"></div>
                </div>
                <div className="space-y-2">
                  <div className="h-4 bg-gray-300 rounded w-32"></div>
                  <div className="h-4 bg-gray-300 rounded w-28"></div>
                </div>
                <div className="h-12 bg-gray-300 rounded w-full"></div>
              </div>

              {/* Features */}
              <div className="border-t pt-6">
                <div className="space-y-2">
                  <div className="h-4 bg-gray-300 rounded w-48"></div>
                  <div className="h-4 bg-gray-300 rounded w-36"></div>
                  <div className="h-4 bg-gray-300 rounded w-44"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
