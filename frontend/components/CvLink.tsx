import { Download } from 'lucide-react'
import { CV } from '@/data/site'

/** My résumé as a PDF of 2 pages. */
export const CvLink = ({ className = '' }: { className?: string }) => (
  <a href={CV} download className={`act cv-link ${className}`}>Download CV <Download className="h-4 w-4" aria-hidden="true" /></a>
)
