import './App.css'
import { Routes, Route } from 'react-router-dom'
import Navbar from './componants/Navbar'
import Home from './componants/Home'
import About from './componants/About'
import Stor from './componants/Stor'
import ShoppingCartProvider from "./context/ShoppingCartContext"
function App() {
  return (
    <>
      <div className=''>

        <ShoppingCartProvider>
          <Navbar className=""/>
          <Routes>
            <Route path='/' element={<Home />} />
            <Route path='/about' element={<About />} />
            <Route path='/stor' element={<Stor />} />
          </Routes>
        </ShoppingCartProvider>
      </div>
    </>
  )
}

export default App
