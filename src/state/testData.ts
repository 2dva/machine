import type { Dispatch } from '@reduxjs/toolkit'
import { addMatter, type StateBox } from './slices'

const testData1: StateBox = {
  id: 1,
  name: 'Heat',
  color: '#5b5',
  colorBg: '#000',
  automate: true,
  workerRate: 0.22,
  rate: 0,
  lastTs: 123213,
  updated: Date.now(),
  amount: 15,
  amountMax: 100,
  workers: 0,
  workersMax: 3,
}

const testData2: StateBox = {
  id: 2,
  name: 'Tanks',
  color: '#be550f',
  colorBg: '#000',
  automate: true,
  workerRate: 0.4,
  rate: 0,
  lastTs: 123213,
  updated: Date.now(),
  amount: 75,
  amountMax: 120,
  workers: 0,
  workersMax: 3,
}

export const addTestMatters = (dispatch: Dispatch) => {
  dispatch(addMatter(testData1))
  // dispatch(addMatter(testData2))
}
