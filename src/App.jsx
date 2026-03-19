

import { Route, Routes} from "react-router-dom"
import Navbar from "./Navbar"
import About from "./About"
import Homee from "./Homee"
import Menus from "./Menus"
import Reservation from "./Reservation"
import Logine from "./Logine"


function App() {
  

  return (
    <>
    <Navbar/>
        <Routes>
          
          <Route path='/' element={<Homee/>} />
          <Route path='/about' element={<About/>} />
          <Route path='/menus' element={<Menus/>} />
          <Route path='/reservation' element={<Reservation/>} />
          <Route path='/login' element={<Logine/>} />

        </Routes>
    </>
  )
}




export default App
