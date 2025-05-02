import { useState } from 'react'
import '../App.css'
import Artists from './Artists'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Artists />
    </>
  )
}

export default App
