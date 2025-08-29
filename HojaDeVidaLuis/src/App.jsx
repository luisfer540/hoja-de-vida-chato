import { useState } from 'react'

import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css';
import { PrincipalIndex } from './Pages/Cliente/Pages/Index/PrincipalIndex';
import { CvCivilCompletaPrincipal } from './Pages/Cliente/Pages/ObrasCiviles/HojaVidaCompleta/CvCivilCompletaPrincipal';





function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    {/*<PrincipalIndex/>*/}
   
      <CvCivilCompletaPrincipal/>
  
    
    </>
  )
}

export default App
