import s from './Chain.module.css'

// Three events in a row. Each keeps the hash of the one before it, so a change in the middle shows.
export function Chain() {
  return (
    <div className={s.chain} role="img" aria-label="Three events in a row. Event 42 keeps the hash of event 41, and they match. Event 42 was edited, so its hash is now d90f, but event 43 still keeps the old one, 51ab. They no longer match.">
      <div className={s.event}><b>41</b></div>
      <div className={s.link}><span>8c1e</span><span>8c1e</span></div>
      <div className={s.event} data-edited=""><b>42</b><span>edited</span></div>
      <div className={s.link} data-broken=""><span>d90f</span><span>51ab</span></div>
      <div className={s.event}><b>43</b></div>
    </div>
  )
}
