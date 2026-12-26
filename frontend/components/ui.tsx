'use client'
// Rixl UI, re-exported behind one client boundary so server pages can use it. Import components
// from here, not from the package. Rixl's largest button is 40px high; every button on this site
// is 44px and flat (app/globals.css takes the shadows off), so use Action for anything a visitor presses.
import type { ComponentProps } from 'react'
import { Button } from '@rixl/ui/button'

export { Tabs, TabsList, TabsTrigger, TabsContent } from '@rixl/ui/tabs'
export { Dialog, DialogContent, DialogTitle, DialogTrigger, DialogClose } from '@rixl/ui/dialog'
export { Slider } from '@rixl/ui/slider'
export { Breadcrumb, BreadcrumbList, BreadcrumbItem, BreadcrumbLink, BreadcrumbPage, BreadcrumbSeparator } from '@rixl/ui/breadcrumb'

export function Action({ className = '', ...props }: ComponentProps<typeof Button>) {
  return <Button glass={false} {...props} className={`h-11 px-4 text-[15px] has-[>svg]:px-4 ${className}`} />
}
