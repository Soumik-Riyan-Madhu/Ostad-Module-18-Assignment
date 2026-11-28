function Loading({ count = 6 }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {Array.from({ length: count }).map((_, index) => (
        <div
          key={index}
          className="bg-white rounded-2xl p-6 border border-slate-200"
        >
          {/* Category */}
          <div className="h-6 w-24 rounded-full bg-slate-200 animate-pulse mb-6" />

          {/* Title */}
          <div className="space-y-3 mb-5">
            <div className="h-5 w-full rounded bg-slate-200 animate-pulse" />
            <div className="h-5 w-4/5 rounded bg-slate-200 animate-pulse" />
          </div>

          {/* Description */}
          <div className="space-y-3 mb-8">
            <div className="h-3 w-full rounded bg-slate-200 animate-pulse" />
            <div className="h-3 w-full rounded bg-slate-200 animate-pulse" />
            <div className="h-3 w-3/4 rounded bg-slate-200 animate-pulse" />
          </div>

          {/* Button */}
          <div className="h-10 w-32 rounded-lg bg-slate-200 animate-pulse" />
        </div>
      ))}
    </div>
  )
}

export default Loading
