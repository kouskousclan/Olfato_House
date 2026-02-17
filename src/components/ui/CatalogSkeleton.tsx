export function CatalogSkeleton() {
    return (
        <section className="flex-grow py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
            <div className="mb-20 text-center">
                <div className="h-12 w-64 bg-gray-200 rounded mx-auto mb-8 animate-pulse" />
                <div className="w-16 h-[2px] bg-gray-300 mx-auto mb-12" />
                <div className="max-w-md mx-auto h-12 bg-gray-200 rounded animate-pulse" />
            </div>

            {/* Filter Tabs Skeleton */}
            <div className="flex gap-4 justify-center mb-16">
                {[1, 2, 3, 4, 5].map((i) => (
                    <div key={i} className="h-10 w-24 bg-gray-200 rounded animate-pulse" />
                ))}
            </div>

            {/* Product Grid Skeleton */}
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-8">
                {Array.from({ length: 12 }).map((_, i) => (
                    <div key={i} className="animate-pulse">
                        <div className="bg-gray-200 aspect-[3/4] mb-4 rounded" />
                        <div className="h-4 bg-gray-200 rounded w-3/4 mb-2" />
                        <div className="h-3 bg-gray-200 rounded w-1/2 mb-2" />
                        <div className="h-4 bg-gray-200 rounded w-1/3" />
                    </div>
                ))}
            </div>
        </section>
    )
}
