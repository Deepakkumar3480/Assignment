import React from 'react'

const Box1 = ({src,title,para}) => {
  return (
    <div className='w-[30%] h-full flex flex-col shadow-2xl p-6 rounded-2xl bg-[#E4E9ED]'>
      <div className='w-[50px] h-[50px] rounded-[45%] bg-[#FFEFF6] flex items-center justify-center mb-3'>
        <img src={src} className="w-[30px] h-[30px] object-contain"  alt="" />
      </div>
      <div>
        <h1 className='text-2xl text-blue-700 font-semibold mb-2'>{title}</h1>
        <p className='text-md'>{para}</p>
      </div>
    </div>
  )
}

export default Box1
