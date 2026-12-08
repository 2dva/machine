import { createEntityAdapter, createSlice } from '@reduxjs/toolkit'
import { calcProgressAmount } from '../utils'

export type StateBox = {
  id: number
  name: string
  color: string
  colorBg: string
  automate: boolean
  workerRate: number
  rate: number
  lastTs: number
  updated: number
  amount: number
  amountMax: number
  workers: number
  workersMax: number
}

export type State = {
  boxes: Record<string, StateBox>
}

const matterAdapter = createEntityAdapter<StateBox>()
const emptyInitialState = matterAdapter.getInitialState()
// const initialState = matterAdapter.upsertMany(emptyInitialState, [])

const matterSlice = createSlice({
  name: 'matters',
  initialState: emptyInitialState,
  reducers: {
    updateMatter: matterAdapter.updateOne,
    addMatter: matterAdapter.setOne,
    // test (state, action) => missionsAdapter.upsertOne(state, action.payload),
     addWorker: (state, action) => {
      const id = action.payload
      const data = state.entities[id]

      if (data && data.workers < data.workersMax) {
        const curAmount = calcProgressAmount(data.amount, data.amountMax, data.rate, data.updated)
        data.amount = curAmount
        data.workers++
        data.rate = data.workerRate * data.workers
        // console.log(`Rate = ${data.rate}`);
       
        data.updated = Date.now()
      }
    },
    removeWorker: (state, action) => {
      const id = action.payload
      const data = state.entities[id]

      if (data && data.workers > 0) {
        const curAmount = calcProgressAmount(data.amount, data.amountMax, data.rate, data.updated)
        data.amount = curAmount
        data.workers--
        data.rate = data.workerRate * data.workers
        data.updated = Date.now()
      }
    },
    // add more reducers here ...
  },
})

export const { selectAll: selectAllMatters, selectById: selectMatterById } = matterAdapter.getSelectors(
  (state: any) => state.matters
)
export const { updateMatter, addMatter, addWorker, removeWorker } = matterSlice.actions
export const rootReducer = matterSlice.reducer
