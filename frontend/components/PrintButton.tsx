'use client'
import { Printer } from 'lucide-react'

/** The About page prints as a CV, and nothing on a screen would say so. */
export const PrintButton = () => (
  <button type="button" className="act print-cv" onClick={() => print()}>Print this page as a CV <Printer className="h-4 w-4" aria-hidden="true" /></button>
)
