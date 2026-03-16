export function TableSkeleton() {
  const columnWidths = [120, 100, 100, 400, 150, 180, 120, 120, 100, 100, 100, 120, 120, 80, 120, 175, 120, 150];

  return (
    <div className="space-y-4 animate-in fade-in-0 duration-500">
      {/* Toolbar skeleton */}
      <div className="flex items-center justify-end gap-3">
        <div className="flex items-center gap-2">
          <div className="h-4 w-32 bg-muted/60 rounded animate-pulse" />
          <div className="h-9 w-20 bg-muted/60 rounded border animate-pulse" />
        </div>
        <div className="h-9 w-40 bg-muted/60 rounded border animate-pulse" />
      </div>

      {/* Table skeleton */}
      <div className="rounded-lg">
        <div className="overflow-hidden">
          <table className="text-sm relative w-full" style={{ tableLayout: "fixed" }}>
            {/* Header */}
            <thead className="bg-accent sticky top-0 z-20">
              <tr>
                {columnWidths.map((width, i) => (
                  <th
                    key={i}
                    style={{ width: `${width}px` }}
                    className="px-4 py-3 text-left"
                  >
                    <div className="relative overflow-hidden">
                      <div className="h-4 w-3/4 bg-muted/70 rounded" />
                      <div className="absolute inset-0 -translate-x-full animate-shimmer bg-gradient-to-r from-transparent via-background/40 to-transparent" />
                    </div>
                  </th>
                ))}
              </tr>
            </thead>

            {/* Body */}
            <tbody>
              {Array.from({ length: 15 }).map((_, rowIdx) => (
                <tr
                  key={rowIdx}
                  className={rowIdx % 2 === 0 ? 'bg-background' : 'bg-surface'}
                >
                  {columnWidths.map((width, colIdx) => (
                    <td
                      key={colIdx}
                      style={{ width: `${width}px` }}
                      className="px-4 py-3"
                    >
                      <div className="relative overflow-hidden">
                        {/* Status column (0) - badge style */}
                        {colIdx === 0 ? (
                          <div className="flex items-center">
                            <div className="h-6 w-20 bg-muted/50 rounded-full" />
                          </div>
                        ) : /* Category column (2) - color dot */
                        colIdx === 2 ? (
                          <div className="flex items-center gap-2">
                            <div className="h-3 w-3 bg-muted/60 rounded-full" />
                            <div className="h-4 w-8 bg-muted/50 rounded" />
                          </div>
                        ) : /* Divisions column (5) - tags */
                        colIdx === 5 ? (
                          <div className="flex flex-wrap gap-1">
                            <div className="h-5 w-16 bg-muted/50 rounded-full" />
                            <div className="h-5 w-12 bg-muted/50 rounded-full" />
                          </div>
                        ) : /* Regular columns */
                        (
                          <div
                            className="h-4 bg-muted/50 rounded"
                            style={{
                              width: `${Math.min(width - 30, 50 + Math.random() * (width - 80))}px`
                            }}
                          />
                        )}
                        <div
                          className="absolute inset-0 -translate-x-full animate-shimmer bg-gradient-to-r from-transparent via-background/30 to-transparent"
                          style={{ animationDelay: `${rowIdx * 0.05}s` }}
                        />
                      </div>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* No data placeholder (hidden, for layout) */}
        <div className="hidden" />
      </div>

      {/* Pagination skeleton */}
      <div className="border-t bg-muted/30 px-4 py-3 rounded-b-lg">
        <div className="flex items-center justify-between">
          <div className="relative overflow-hidden">
            <div className="h-5 w-72 bg-muted/60 rounded" />
            <div className="absolute inset-0 -translate-x-full animate-shimmer bg-gradient-to-r from-transparent via-background/40 to-transparent" />
          </div>

          <div className="flex items-center gap-2">
            <div className="h-8 w-8 bg-muted/60 rounded border" />
            <div className="h-8 w-28 bg-muted/60 rounded border" />
            <div className="h-8 w-32 bg-muted/60 rounded border" />
            <div className="h-8 w-24 bg-muted/60 rounded border" />
            <div className="h-8 w-8 bg-muted/60 rounded border" />
          </div>
        </div>
      </div>
    </div>
  );
}
