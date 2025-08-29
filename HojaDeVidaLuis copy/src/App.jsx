import { useState } from 'react'

import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css';
import { PrincipalIndex } from './Pages/Cliente/Pages/Index/PrincipalIndex';




function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <PrincipalIndex/>
    </>
  )
}

export default App
