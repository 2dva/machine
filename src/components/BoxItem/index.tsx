import css from './index.module.scss'
import type { StateBox } from '../../state/slices'
import { ProgressBar } from '../ProgressBar'
import { useDispatch } from 'react-redux'
import { addWorker, removeWorker, switchAutomate } from '../../state/slices'

// виджет субстанции (+- a/b progress, switcher)
export const BoxItem = ({ data }: { data: StateBox }) => {
  const autoTitle = data.automate ? 'Disable automation' : 'Enable automation'
  const dispatch = useDispatch()

  const toggleAutomate = () => {
    dispatch(switchAutomate(data.id))
  }

  const workerPlus = () => {
    dispatch(addWorker(data.id))
  }

  const workerMinus = () => {
    dispatch(removeWorker(data.id))
  }

  const btnPlus = `${css.button} ${css.buttonWorker} ` + (data.workers >= data.workersMax ? css.buttonDisabled : '')
  const btnMinus = `${css.button} ${css.buttonWorker} ` + (data.workers <= 0 ? css.buttonDisabled : '')

  return (
    <div className={css.boxitem}>
      <div className={css.boxitemRow}>
        {data.automate ? (
          <>
            <button className={btnPlus} onClick={workerPlus}>+</button>
            <button className={btnMinus} onClick={workerMinus}>-</button>
          </>
        ) : (
          <button className={`${css.button} ${css.buttonProduce}`}>Produce</button>
        )}
        <span>{data.workers}/{data.workersMax}</span>
        <ProgressBar data={data} />
        <button className={`${css.button} ${css.buttonAutomate}`} onClick={toggleAutomate}>
          {autoTitle}
        </button>
      </div>
      <div className={css.indicators}></div>
    </div>
  )
}
