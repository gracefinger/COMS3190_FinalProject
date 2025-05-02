import { useState } from 'react'
import '../App.css'
import Artists from './Artists'
import AddArtists from './AddArtists'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <AddArtists />
    </>
  )
}

export default App
