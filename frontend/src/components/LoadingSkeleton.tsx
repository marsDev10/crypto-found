
interface GridCardsSkeletonProps {
    gridCols?: number;
}

interface GridSkeletonProps {
    gridCols?: number;
}

export const GridCardsSkeleton = ({ gridCols = 3 }: GridCardsSkeletonProps) => {
  return (
    <section className="animate-pulse space-y-4">
        <div className={`grid grid-cols-1 md:grid-cols-${gridCols} gap-6`}>
            {Array.from({ length: gridCols }).map((_, index) => (
                <div key={index} className="bg-gray-800 p-6 rounded-xl border-l-4 border-gray-600">
                    <div className="h-6 bg-gray-700 rounded w-3/4 mb-4"></div>
                    <div className="h-8 bg-gray-700 rounded w-1/2"></div>
                </div>
            ))}
        </div>
    </section>

  )
}

export const GridSkeleton = ({ gridCols = 2 }: GridSkeletonProps) => {
    return (
        <div className={`grid grid-cols-${gridCols} gap-6 h-96 rounded-lg p-4 animate-pulse`}>
            {Array.from({ length: gridCols }).map((_, index) => (
                <div key={index} className="w-full  bg-gray-800 p-6 rounded-xl border-l-4 border-gray-600 animate-pulse">
                    <div className="h-6 bg-gray-700 rounded w-3/4 mb-4"></div>
                    <div className="h-8 bg-gray-700 rounded w-1/2"></div>
                </div>
            ))}
        </div>
    )
}
