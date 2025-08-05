import React from 'react'
import { Button, Col, Image, Row } from 'react-bootstrap'

function ElectronicsOnDiplay() {
  return (
    <div className='content mb-20'>
    <Row className='gap-4 max-w-full'>
        <Col  className='bg-[#F1F2F6]  max-w-full h-[35vh] relative'><div className='absolute pt-4 pl-5 z-10'>
            <h3 className='title '>Wireless headphones</h3>
            <p>Starting at $49</p>
            <Button variant="link" className='no-underline'>See more</Button>
            </div>
            <Image src='/src/assets/electronic-store-wireless-headphone.png' className='absolute left-60 top-10 z-0'></Image>
        </Col>

        <Col className='bg-[#E8EBED] max-w-full'><div className='flex relative'>
            <div className='pt-4 pl-5 pr-20'><h3 className='title'>Grooming</h3>
            <p>Starting at $49</p>
            <Button variant="link" className='no-underline'>See more</Button>
            </div>
            <div className='absolute left-72 top-10'><Image src='/src/assets/electronic-store-grooming.png' className=''></Image></div>
        </div></Col>

        <Col  className='bg-[#F8EDD1] max-w-full'><div className='flex relative'>
            <div className='pt-4 pl-5'><h3 className='title w-20'>Video games</h3>
            <p>Starting at $49</p>
            <Button variant="link" className='no-underline'>See more</Button>
            </div>
            <div className='absolute left-56 top-10'><Image src='/src/assets/electronic-store-video-games.png' className=''></Image></div>
        </div></Col>
    </Row>
    
    </div>
  )
}

export default ElectronicsOnDiplay

