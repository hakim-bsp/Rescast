export function SummarySkeleton() {
  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* KPI Cards skeleton */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {Array.from({ length: 3 }).map((_, i) => (
          <div
            key={i}
            className="border rounded-lg p-6 space-y-4 bg-card relative overflow-hidden shadow-sm"
            style={{ animationDelay: `${i * 100}ms` }}
          >
            <div className="space-y-2">
              <div className="relative overflow-hidden rounded">
                <div className="h-4 w-36 bg-gradient-to-r from-muted via-muted/70 to-muted rounded" />
                <div
                  className="absolute inset-0 -translate-x-full animate-shimmer bg-gradient-to-r from-transparent via-white/20 to-transparent"
                  style={{ animationDelay: `${i * 0.2}s` }}
                />
              </div>
              <div className="relative overflow-hidden rounded">
                <div className="h-9 w-28 bg-gradient-to-r from-muted via-muted/70 to-muted rounded" />
                <div
                  className="absolute inset-0 -translate-x-full animate-shimmer bg-gradient-to-r from-transparent via-white/20 to-transparent"
                  style={{ animationDelay: `${i * 0.2 + 0.1}s` }}
                />
              </div>
            </div>
            <div className="relative overflow-hidden rounded">
              <div className="h-3 w-24 bg-gradient-to-r from-muted/60 via-muted/40 to-muted/60 rounded" />
              <div
                className="absolute inset-0 -translate-x-full animate-shimmer bg-gradient-to-r from-transparent via-white/15 to-transparent"
                style={{ animationDelay: `${i * 0.2 + 0.2}s` }}
              />
            </div>
          </div>
        ))}
      </div>

      {/* Charts skeleton */}
      <div className="grid grid-cols-1 gap-6">
        {Array.from({ length: 3 }).map((_, i) => (
          <div
            key={i}
            className="border rounded-lg p-6 space-y-4 bg-card relative overflow-hidden shadow-sm"
            style={{ animationDelay: `${(i + 3) * 100}ms` }}
          >
            <div className="flex items-center justify-between">
              <div className="relative overflow-hidden rounded flex-1">
                <div className="h-6 w-64 bg-gradient-to-r from-muted via-muted/70 to-muted rounded" />
                <div
                  className="absolute inset-0 -translate-x-full animate-shimmer bg-gradient-to-r from-transparent via-white/20 to-transparent"
                  style={{ animationDelay: `${i * 0.3}s` }}
                />
              </div>
              <div className="relative overflow-hidden rounded">
                <div className="h-5 w-20 bg-gradient-to-r from-muted/60 via-muted/40 to-muted/60 rounded" />
                <div className="absolute inset-0 -translate-x-full animate-shimmer bg-gradient-to-r from-transparent via-white/15 to-transparent" />
              </div>
            </div>

            {/* Chart area with bars/lines simulation */}
            <div className="relative h-[320px] bg-gradient-to-b from-muted/30 to-muted/10 rounded-lg p-4 overflow-hidden">
              <div className="h-full flex items-end justify-around gap-2">
                {Array.from({ length: 12 }).map((_, barIndex) => (
                  <div
                    key={barIndex}
                    className="relative flex-1 bg-gradient-to-t from-muted/80 to-muted/40 rounded-t overflow-hidden"
                    style={{
                      height: `${40 + Math.random() * 60}%`,
                      animationDelay: `${barIndex * 0.05}s`
                    }}
                  >
                    <div
                      className="absolute inset-0 -translate-x-full animate-shimmer bg-gradient-to-r from-transparent via-white/25 to-transparent"
                      style={{ animationDelay: `${(i * 0.3) + (barIndex * 0.05)}s` }}
                    />
                  </div>
                ))}
              </div>

              {/* Axis lines */}
              <div className="absolute bottom-0 left-0 right-0 h-px bg-muted" />
              <div className="absolute top-0 bottom-0 left-0 w-px bg-muted" />
            </div>

            {/* Legend */}
            <div className="flex items-center gap-4 pt-2">
              {Array.from({ length: 3 }).map((_, legendIndex) => (
                <div key={legendIndex} className="flex items-center gap-2">
                  <div className="relative overflow-hidden rounded">
                    <div className="h-3 w-3 bg-gradient-to-r from-muted via-muted/70 to-muted rounded-full" />
                    <div className="absolute inset-0 -translate-x-full animate-shimmer bg-gradient-to-r from-transparent via-white/20 to-transparent" />
                  </div>
                  <div className="relative overflow-hidden rounded">
                    <div className="h-3 w-16 bg-gradient-to-r from-muted/60 via-muted/40 to-muted/60 rounded" />
                    <div className="absolute inset-0 -translate-x-full animate-shimmer bg-gradient-to-r from-transparent via-white/15 to-transparent" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
