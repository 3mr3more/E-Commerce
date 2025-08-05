import React, { useState } from 'react'
import { Image } from 'react-bootstrap'

function Brands() {
    const[brands,setbrand]=useState([])
  return (
    <div className='content mt-12 mb-20' >
    <h4 className='pb-3'>Top brands</h4>
    <div className='flex flex-wrap'>
    {Array(6).fill(0).map((_, index) => (
      <div
        key={index}
        className='flex-1 min-w-[100px] sm:min-w-[120px] md:min-w-[150px] lg:min-w-[180px] bg-[#9ca7af] border-solid border-[0.5px] border-r-0 border-slate-300 py-4 lg:pl-12 sm:pl-5'
      >
        <img
          src='/src/assets/electronic-store-top-brand-logo-2.svg'
          alt={`Brand ${index + 1}`}
          className='max-h-12 object-contain'
        />
      </div>
    ))}
  </div>
      
    </div>
  )
}

export default Brands











// <div className='flex flex-wrap '>
// <Image src='/src/assets/electronic-store-top-brand-logo-2.svg' className='bg-white border-solid border-[0.5px] border-r-0 border-slate-300 py-3 px-4'></Image>
// <Image src='/src/assets/electronic-store-top-brand-logo-2.svg' className='bg-white border-solid border-[0.5px] border-r-0 border-slate-300 py-3 px-4'></Image>
// <Image src='/src/assets/electronic-store-top-brand-logo-2.svg' className='bg-white border-solid border-[0.5px] border-r-0 border-slate-300 py-3 px-4'></Image>
// <Image src='/src/assets/electronic-store-top-brand-logo-2.svg' className='bg-white border-solid border-[0.5px] border-r-0 border-slate-300 py-3 px-4'></Image>
// <Image src='/src/assets/electronic-store-top-brand-logo-2.svg' className='bg-white border-solid border-[0.5px] border-r-0 border-slate-300 py-3 px-4'></Image>
// <Image src='/src/assets/electronic-store-top-brand-logo-2.svg' className='bg-white border-solid border-[0.5px] border-slate-300 py-3 px-4'></Image>

//     </div>