import css from './index.module.scss'
import type { StateBox } from '../../state/slices'
import { useEffect, useState } from 'react'
import { calcProgressAmount, formatNumber2dec } from '../../utils'

// const calcProgressWidth = (amount: number, amountMax: number, rate: number, updated: number) => {
//   const timePassed = (Date.now() - updated) / 1000
//   let currentAmount = amount + rate * timePassed
//   if (currentAmount < 0) currentAmount = 0
//   if (currentAmount > amountMax) currentAmount = amountMax
//   return Math.floor((10000 * currentAmount) / amountMax) / 100
// }

// виджет прогресса (title progress, rate, to cap)
export const ProgressBar = ({ data }: { data: StateBox }) => {
  const [w, setW] = useState('0%')
  const style1 = { backgroundColor: data.colorBg }
  // const style2 = {backgroundColor: data.color, width: w}

  const [frame, setFrame] = useState(0)

      // console.log(data.updated);
  useEffect(() => {
    let frameId: number

    const tick = () => {
      const curAmount = calcProgressAmount(data.amount, data.amountMax, data.rate, data.updated)
      const w = `${formatNumber2dec(curAmount)}%`
      setW(w)
      setFrame((prev) => prev + 1)
      frameId = requestAnimationFrame(tick)
    }

    frameId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frameId)
  }, [data.updated])

  const timeLeft = 123
  const fRate = formatNumber2dec(data.rate)

  // useTick({
  //   callback() {
  //     const f = calcProgressWidth(data.amount, data.amountMax, data.rate, data.updated)
  //     const w = `${f}%`
  //     setW(w)
  //   },
  //   isEnabled: true,
  //   priority: UPDATE_PRIORITY.HIGH,
  // })

  return (
    <div className={css.outerbox}>
      <div className={css.progress} style={style1}>
        <div className={css.filled} style={{ backgroundColor: data.color, width: w }}></div>
        <span className={css.name}>{data.name}</span>
        <span className={css.amount}>{formatNumber2dec(data.amount)}/{data.amountMax}</span>
      </div>
      <div className={css.info}>
        Rate: {fRate}/s To Cap: {timeLeft}min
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
