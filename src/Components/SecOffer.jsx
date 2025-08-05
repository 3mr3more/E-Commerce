import React from 'react'
import { Col, Image, Row } from 'react-bootstrap'

function SecOffer({image}) {
  return (
    <div className='content mb-20'>
      <Row >
      {
        image.map((item)=>{
          return(
            <Col >
        <a href='/'>
        <Image src={`/src/assets/${item}`} className='w-full'></Image>
        </a>
        </Col>
          )})
      }
        
       
      </Row>
    </div>
  )
}

export default SecOffer
