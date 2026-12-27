'use client'
// Rixl UI, re-exported behind one client boundary so server pages can use it. Import components
// from here, not from the package. Rixl's largest button is 40px high and every button on this site
// is 44px, so use Action for anything a visitor presses. Each design shapes .btn in its own way.
import type { ComponentProps } from 'react'
import { Button } from '@rixl/ui/button'

export { Tabs, TabsList, TabsTrigger, TabsContent } from '@rixl/ui/tabs'
export { Dialog, DialogContent, DialogTitle, DialogTrigger, DialogClose } from '@rixl/ui/dialog'
export { Slider } from '@rixl/ui/slider'
export { Breadcrumb, BreadcrumbList, BreadcrumbItem, BreadcrumbLink, BreadcrumbPage, BreadcrumbSeparator } from '@rixl/ui/breadcrumb'
// 34 kB, so it is only fetched when somebody reaches for it.
export const dropdownMenu = () => import('@rixl/ui/dropdown-menu')

const looks = { primary: 'btn-solid', outline: 'btn-line' } as Record<string, string>

export function Action({ className = '', variant = 'primary', ...props }: ComponentProps<typeof Button>) {
  return <Button glass={false} variant={variant} {...props} className={`btn ${looks[variant ?? 'primary'] ?? ''} h-11 px-4 text-[0.9375rem] has-[>svg]:px-4 ${className}`} />
}