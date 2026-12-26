'use client'
import { PayoutDemo } from './PayoutDemo'
import { VideoDemo } from './VideoDemo'
import css from './WorkExhibit.module.css'

// A demo on its own project page: a full-width card with its own h2 and no tabs.
export const PayoutStandalone = () => (
  <div className={`demos-panel opposite ${css.exhibit}`}><div className={css.panel}><PayoutDemo active alone /></div></div>
)
export const VideoStandalone = () => (
  <div className={`demos-panel opposite ${css.exhibit}`}><div className={css.panel}><VideoDemo active alone go /></div></div>
)
