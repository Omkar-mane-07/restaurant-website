

import {BrowserRouter, Route, Routes} from "react-router-dom"
import Homee from "./Homee"
import Login from "./Login"
import Navbar from "./Navbar"


function App() {
  

  return (
    <>
<Navbar/>
 <BrowserRouter>
        <Routes>
          
          <Route path='/' element={<Homee/>} />
          <Route path='/login' element={<Login/>} />
        </Routes>
        </BrowserRouter>
    </>
  )
}




export default App
