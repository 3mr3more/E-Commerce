import React from 'react'
import { Image } from 'react-bootstrap'

function ReviewEveryone() {
  return (
    <div className='content mt-12 mb-20'>
    <h4>What is everyone saying?</h4>
    <div className='grid grid-cols-1 md:grid-cols-3 gap-10 mt-4'>
    {[...Array(6)].map((_, index) => (

    <div key={index} className='bg-white p-8'>
    <p>⭐⭐⭐⭐⭐</p>
    <p>Dolores porro laboriosam molestias est quo. Et et eos. Ab error modi labore sed eaque est. Quaerat aut est fugiat.</p>
     <div className='flex'>
       <Image src='/src/assets/electronic-store-reviewer-avatar-image-3.jpg' className='rounded-full w-10 h-10 object-cover'></Image>
       <p className='font-bold ml-3 mt-2'>Rafael Stokes</p>
     </div>
    </div>
    ))}
    </div>
    </div>
  )
}

export default ReviewEveryone
