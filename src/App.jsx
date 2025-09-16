import React from 'react'
import Navbar from './component/Navbar'
import Home from './pages/Home'
import Footer from './component/Footer'


const App = () => {
  return (
    <div className='flex flex-col bg-[#D7E0E7] min-h-screen relative'>
      <Navbar/>
      {/* <div className='bg-[#D7E0E7] min-h-screen flex flex-col justify-center items-center '> */}
        <Home/>
        
        <Footer/>
      {/* </div> */}
      {/* <div className='bg-[#D7E0E7]'>
        
      </div> */}
    </div>
  )
}

export default App
