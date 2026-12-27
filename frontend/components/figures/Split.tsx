import s from './Split.module.css'

// One payment, cut once, and paid out at two moments. Time runs down, and each part stays under its place
// in the whole.
export function Split() {
  return (
    <div className={s.wrap}>
      <div className={s.split}>
        <p>the customer pays</p>
        <p className={s.whole}><b>in full</b></p>
        <p>the stylist gets</p>
        <ol>
          <li><b>70%</b> <span>at the start</span></li>
          <li><b>30%</b> <span>when the order is completed</span></li>
        </ol>
      </div>
    </div>
  )
}
