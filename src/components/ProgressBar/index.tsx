import css from './index.module.scss'
import type { StateBox } from '../../state/slices'
import { useEffect, useState } from 'react'
import { calcProgressAmount, formatNumber2dec } from '../../utils'

export const ProgressBar = ({ data }: { data: StateBox }) => {
  const [curAmount, setCurAmount] = useState(0)
  const style1 = { backgroundColor: data.colorBg }

  useEffect(() => {
    let frameId: number

    const tick = () => {
      const progressAmount = calcProgressAmount(data.amount, data.amountMax, data.rate, data.updated)
      setCurAmount(progressAmount)
      frameId = requestAnimationFrame(tick)
    }

    frameId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frameId)
  }, [data.updated])

  const fRate = formatNumber2dec(data.rate)
  const w = `${formatNumber2dec((100 * curAmount) / data.amountMax)}%`
  const timeLeft = data.rate > 0 ? (data.amountMax - curAmount) / data.rate / 60 : 0
  const fTimeLeft = timeLeft > 0 ? `${formatNumber2dec(timeLeft)}min` : 'UNKNOWN'

  return (
    <div className={css.outerbox}>
      <div className={css.progress} style={style1}>
        <div className={css.filled} style={{ backgroundColor: data.color, width: w }}></div>
        <span className={css.name}>{data.name}</span>
        <span className={css.amount}>
          {formatNumber2dec(curAmount)}/{data.amountMax}
        </span>
      </div>
      <div className={css.info}>
        <span>Rate: {fRate}/s</span>
        <span>To Cap: {fTimeLeft}</span>
      </div>
    </div>
  )
}
