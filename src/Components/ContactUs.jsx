import React from 'react'
import { Button, Col, Image, Row } from 'react-bootstrap'

function ContactUs() {
  return (
    <div className='content mt-20'>
      <Row>
      
        <Col className='border-solid border-t-[2px] border-[#dce3e5] mt-5 pt-5 border-x-0 border-b-0'>
        <Button variant="link" className='text-black'>Expert advice</Button>
        <h4 className='font-bold'>+20-010-122-459-60</h4></Col>
        <Col className='border-solid border-t-[2px] border-[#dce3e5] mt-5 pt-5 border-x-0 border-b-0'>
        <Button variant="link" className='text-black'>Customer service</Button>
        <h4 className='font-bold'>+20-101-224-5960</h4></Col>
        <Col className='border-solid border-t-[2px] border-[#dce3e5] mt-5 pt-5 border-x-0 border-b-0'>
        <Button variant="link" className='text-black'>Have any questions?</Button>
        <h4 className='ml-3 font-bold'>Contact us</h4></Col>
    
        <Col><Image src='/src/assets/electronic-store-support-team.png'></Image></Col>
      </Row>
    </div>
  )
}

export default ContactUs
