import './App.css'
import { Matters } from './components/Matters'
import { useDispatch } from 'react-redux'
import { useEffect } from 'react'
import { addTestMatters } from './state/testData'
import { ErrorBoundary } from 'react-error-boundary'
import { ErrorFallback } from './components/ErrorFallback/ErrorFallback'

export const App = () => {
  const dispatch = useDispatch()

  useEffect(() => {
    addTestMatters(dispatch)
  }, [])

  return (
    <>
      <ErrorBoundary FallbackComponent={ErrorFallback}>
        <section id="machine">
          <Matters listId="main"></Matters>
        </section>
      </ErrorBoundary>
    </>
  )
}
