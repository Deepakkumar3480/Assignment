import React from 'react'
import Box1 from '../Box1'
const details = [
    {
        src:'https://www.empireblue.in/icons/excellence.svg',
        title:"Revolutionary Technology",
        para:'Groundbreaking invention that eliminates the expiration date on bottled water'
    },
     {
        src:'https://www.empireblue.in/icons/pure.svg',
        title:"Safe & Pure",
        para:'Ensuring lifelong freshness and health through advanced purification'
    },
     {
        src:'https://www.empireblue.in/icons/eco.svg',
        title:"Sustainable Solution",
        para:'Eco-friendly approach to water preservation and distribution'
    },

]

const HomefifthPortion = () => {
  return (
    <div className='w-full h-[60vh] flex justify-center items-center mt-12'>
      <div className='w-[80%] flex justify-between'>
        {details.map((item,index)=>(
            <Box1 src={item.src} title={item.title} para={item.para}/>
        ))}
      </div>
    </div>
  )
}

export default HomefifthPortion
