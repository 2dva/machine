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

const setWorkers = (state: StateBox, workers: number) => {
  if (workers >= 0 && workers <= state.workersMax) {
    state.workers = workers
  }
}

const recalculate = (state: StateBox) => {
  state.amount = calcProgressAmount(state.amount, state.amountMax, state.rate, state.updated)
  state.rate = state.workerRate * state.workers
  state.updated = Date.now()
}

const matterSlice = createSlice({
  name: 'matters',
  initialState: emptyInitialState,
  reducers: {
    updateMatter: matterAdapter.updateOne,
    addMatter: matterAdapter.setOne,
    switchAutomate: (state, action) => {
      const id = action.payload
      const data = state.entities[id]

      data.automate = !data.automate
      setWorkers(data, 0)
      recalculate(data)
    },
    addWorker: (state, action) => {
      const id = action.payload
      const data = state.entities[id]

      setWorkers(data, data.workers + 1)
      recalculate(data)
    },
    removeWorker: (state, action) => {
      const id = action.payload
      const data = state.entities[id]

      setWorkers(data, data.workers - 1)
      recalculate(data)
    },
    // add more reducers here ...
  },
})

export const { selectAll: selectAllMatters, selectById: selectMatterById } = matterAdapter.getSelectors(
  (state: any) => state.matters
)
export const { updateMatter, addMatter, addWorker, removeWorker, switchAutomate } = matterSlice.actions
export const rootReducer = matterSlice.reducer
