import React from 'react'
import { Button, Col, Form, Row } from 'react-bootstrap'
import {faEnvelopeOpen} from '@fortawesome/free-regular-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { library } from '@fortawesome/fontawesome-svg-core';

library.add(faEnvelopeOpen);

function Subscribe() {
  return (
    <div className='bg-white w-full'>
    <div className='content '>
    <Row>
    <Col sm="12" md="6" lg="3" className='d-flex py-16'>
    
    <FontAwesomeIcon icon={faEnvelopeOpen} size="3x" />
    <h5 className='ml-2'>Subscribe to<br></br> our newsletter</h5>
    
    </Col>
    <Col sm="12" md="6" lg="3" className='border-solid border-l-[2px] border-[#dce3e5] border-y-0 border-r-0 h-28 pb-10 pt-[1.5rem] mt-[40px] pl-10 '>
        <p>Sign up for all the latest news<br></br> and special offers</p>
        </Col>
        <Col sm="12" md="12" lg="6" className='py-16'>
        <div className='d-flex ml-16'>
          <div className='lg:w-[70%] sm:w-[300px] rounded-none'>
            <Form.Control
              type="text"
              placeholder="Your email"
              className=" mr-sm-2 p-3"
            />
  
          </div>
          <div>
            <Button type="submit" className='px-5 py-[9px] rounded-none ml-3 bg-black hover:bg-[#0573f0]'><span className='text-lg font-semibold text-[20px]'>Subscribe</span></Button>
          </div>
        </div>
        </Col>

    </Row>
    </div>
      
    </div>
  )
}

export default Subscribe
