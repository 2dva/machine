import css from './index.module.scss'
import type { StateBox } from '../../state/state'
import { ProgressBar } from '../ProgressBar'

// виджет субстанции (+- a/b progress, switcher)
export const BoxItem = ({ data }: { data: StateBox }) => {
  const autoTitle = data.automate ? 'Disable automation' : 'Enable automation'
  
  return (
    <div className={css.boxitem}>
      {
        data.automate ?
          <>
            <button>+</button>
            <button>-</button>
          </>
        : <button>Produce</button>
      }
      {data.workers}/{data.workersMax}
      <ProgressBar data={data} />
      <button>{autoTitle}</button>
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