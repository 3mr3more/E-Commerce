import React from 'react'
import { Button, Col, Image, Row } from 'react-bootstrap'

function BusinessCard() {
  return (
    <div className='lg:mx-40 mx-20'>
    <Row>
        <Col className='bg-white pt-16 pl-10 leading-8'>
        <p className="blockquote-footer">Brand’s deal</p>
    <h2 className=''>Save up to $200 on select Samsung washing machine</h2>
    <p>Tortor purus et quis aenean tempus tellus fames.</p>
          <Button variant="link" className='no-underline font-bold text-lg'>See more</Button>
        </Col>
        <Col className='p-0'>
        <Image src={`/src/assets/electronic-store-promotional-banner-hwidth-1.jpg`} className='w-full h-full'></Image>
        </Col>
    </Row>
      
    </div>
  )
}

export default BusinessCard
