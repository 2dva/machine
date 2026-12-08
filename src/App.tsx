import './App.css'
import { Matters } from './components/Matters'
import { useDispatch } from 'react-redux'
import { useEffect } from 'react'
import { addTestMatters } from './state/testData'

// Не забыть что для реакта надо оборачивать App в
// <Provider store={store}>

export const App = () => {
  const dispatch = useDispatch()

  useEffect(() => {
    addTestMatters(dispatch)
  }, [])

  return (
    <>
      <section id="machine">
        <Matters listId="main"></Matters>
      </section>
    </>
  )
}
