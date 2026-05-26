export function ProductCardSkeleton() {
  return (
    <div className="bg-dark-100 rounded-2xl overflow-hidden border border-dark-400 animate-pulse">
      <div className="aspect-square bg-dark-300" />
      <div className="p-4 space-y-3">
        <div className="h-3 bg-dark-400 rounded w-1/3" />
        <div className="h-4 bg-dark-400 rounded w-4/5" />
        <div className="h-3 bg-dark-400 rounded w-2/3" />
        <div className="h-5 bg-dark-400 rounded w-2/5 mt-2" />
      </div>
    </div>
  )
}

export function PageSkeleton({ count = 8 }) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
      {Array.from({ length: count }).map((_, i) => (
        <ProductCardSkeleton key={i} />
      ))}
    </div>
  )
}
