import './App.css'
import { BoxItem } from './components/BoxItem'
import { testData1, testData2 } from './state/testData'

function App() {

  return (
    <>
      <section id="machine">
        <BoxItem data={testData1}></BoxItem>
        <BoxItem data={testData2}></BoxItem>
      </section>
    </>
  )
}

export default App
