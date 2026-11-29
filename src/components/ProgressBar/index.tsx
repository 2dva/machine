import css from './index.module.scss'
import type { StateBox } from '../../state/state'

// виджет прогресса (title progress, rate, to cap)
export const ProgressBar = ({ data }: { data: StateBox }) => {
    const left = 123
    const f = Math.round(100 * data.amount / data.amountMax)
    const w = `${f}%`
    const colors1 = {backgroundColor: data.colorBg}
    const colors2 = {backgroundColor: data.color, width: w}
    const style1 = {width: '50%'}
  return (
    <div className={css.outerbox}>
        <div className={css.progress} style={colors1}>
            <div className={css.filled} style={colors2}>
            </div>
            <span className={css.name}>
                {data.name}
            </span>
        </div>
        <div className={css.info}>
            Rate: {data.rate}/s To Cap: {left}min
        </div>
    </div>
  )
}

  //   name: 'Heat',
  //   automate: true,
  //   rate: 1,
  //   lastTs: 123213,
  //   amount: 15,
  //   amountMax: 100,
  //   workers: 1,
  //   workersMax: 3