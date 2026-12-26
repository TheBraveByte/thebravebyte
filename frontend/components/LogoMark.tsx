// The YA monogram from the prototype. The orange dot marks where the arms of the Y meet.
export function LogoMark() {
  return (
    <svg viewBox="0 0 48 48" className="h-9 w-9 flex-none" aria-hidden="true">
      <rect x="1" y="1" width="46" height="46" rx="13" fill="var(--color-bg-secondary)" stroke="var(--color-border)" strokeWidth="1.3" />
      <path d="M9 11 17 21 25 11M17 21v16M22 37 31 11l8 26M26 28h10" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="square" />
      <circle cx="17" cy="21" r="2.8" fill="var(--color-accent)" />
    </svg>
  )
}
