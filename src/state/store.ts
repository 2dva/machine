import { configureStore } from '@reduxjs/toolkit'
import { rootReducer } from './slices'

export const store = configureStore({
  reducer: { matters: rootReducer },
})

export const dispatchAction = store.dispatch
