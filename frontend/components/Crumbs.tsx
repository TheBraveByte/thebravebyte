import Link from 'next/link'
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from '@/components/ui'

export function Crumbs({ to, label, current }: { to: string, label: string, current: string }) {
  return (
    <Breadcrumb aria-label="Breadcrumb" className="enter font-mono text-[13px] text-text-muted">
      <BreadcrumbList className="gap-x-2 gap-y-0 text-text-muted sm:gap-x-2 sm:gap-y-0">
        <BreadcrumbItem>
          <BreadcrumbLink render={<Link href={to} />} className="inline-flex min-h-11 items-center underline decoration-border underline-offset-[5px] hover:text-text">{label}</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator>/</BreadcrumbSeparator>
        <BreadcrumbItem>
          {/* Rixl marks the current page aria-disabled; it is plain text here, not a disabled control. */}
          <BreadcrumbPage aria-disabled={false} className="text-text-secondary">{current}</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  )
}
