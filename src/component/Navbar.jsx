import React from 'react'

const Navbar = () => {
  return (
    <div className='w-[100%] bg-white flex justify-between items-center p-4 shadow-md'>
      <div className='w-[80%] mx-auto flex justify-between items-center'>
        <div className='text-blue-600'>
        <img src="https://www.empireblue.in/_next/image?url=%2Flogo1.png&w=640&q=75" width={200} alt="logo" />
      </div>
      <div>
        <ul className='flex space-x-6 justify-center items-center text-xl font-semibold '>
            <li className=''><a href="#" className='text-gray-600 hover:text-[#4284FF]'>Home</a></li>
            <li><a href="#" className='text-gray-600 hover:text-[#4284FF] '>About Us</a></li>
            <li><a href="#" className='text-gray-600 hover:text-[#4284FF]'>Service</a></li>
            <li><a href="#" className='text-gray-600 hover:text-[#4284FF]'>Contact</a></li>
            <button className='py-2 px-6 bg-blue-800 text-white rounded-2xl'>Book Now </button>
        </ul>
      </div>
      </div>
    </div>
  )
}

export default Navbar
