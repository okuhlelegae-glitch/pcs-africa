export default function GoldDivider({ className = '' }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-3 ${className}`}>
      <div className="h-px flex-1 bg-gradient-to-r from-transparent via-gold/40 to-transparent" />
      <svg width="24" height="12" viewBox="0 0 24 12" className="text-gold/60 shrink-0">
        <path d="M0 6h8M16 6h8M10 1l2 5-2 5M14 1l-2 5 2 5" stroke="currentColor" strokeWidth="1" fill="none" />
      </svg>
      <div className="h-px flex-1 bg-gradient-to-r from-transparent via-gold/40 to-transparent" />
    </div>
  )
}
