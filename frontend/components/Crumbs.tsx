import Link from 'next/link'
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from '@/components/ui'

/** The way back, and where one is. A note leaves out its own name: it is long, and the title under it says it. */
export function Crumbs({ to, label, current }: { to: string, label: string, current?: string }) {
  return (
    <Breadcrumb aria-label="Breadcrumb" className="crumbs label enter">
      <BreadcrumbList className="flex-nowrap gap-2 text-text-muted sm:gap-2">
        <BreadcrumbItem><BreadcrumbLink render={<Link href={to} />} className="crumb-back">{label}</BreadcrumbLink></BreadcrumbItem>
        {current && <>
          <BreadcrumbSeparator>/</BreadcrumbSeparator>
          {/* Rixl marks the current page aria-disabled; it is plain text here, not a disabled control. */}
          <BreadcrumbItem><BreadcrumbPage aria-disabled={false} className="text-text-secondary">{current}</BreadcrumbPage></BreadcrumbItem>
        </>}
      </BreadcrumbList>
    </Breadcrumb>
  )
}
