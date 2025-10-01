import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import Contact from './Contact.jsx'
import Home from './Home.jsx'
import Homeg from './Homeg.jsx'
import Footer from './Footer.jsx'
import Covid from './Covid.jsx'
import Bike from './Bike.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
   
    <Home/>
     <Bike/>
    <Covid/>
    {/* <Homeg/> */}
    <Contact />
    <Footer/>
  </StrictMode>,
)
