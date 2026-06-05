export function Skeleton({ width, height, className }: { width?: string; height?: string; className?: string }) {
  return (
    <div
      className={`anim-shimmer rounded-[var(--radius-xs)] ${className ?? ""}`}
      style={{ width, height }}
    />
  );
}

export function SkeletonRow() {
  return (
    <div className="flex items-center gap-4 px-5 py-3 border-b border-[var(--hairline)]">
      <Skeleton width="16px" height="16px" />
      <Skeleton width="220px" height="13px" />
      <Skeleton width="70px" height="19px" className="ml-auto" />
      <Skeleton width="90px" height="13px" />
      <Skeleton width="60px" height="13px" />
    </div>
  );
}
