import React, { useState } from 'react'
import { Col, Container, Row } from 'react-bootstrap'
import Card from 'react-bootstrap/Card';


const Prodects = () => {
  const[item,setitem]=useState([{id:1,name:'AIR CONDITIONER',image:'electronic-store-category-image-06.jpg'},
    {id:2,name:'AUDIO & VIDEO',image:'electronic-store-category-image-08.jpg'},
    {id:3,name:'GADGETS',image:'electronic-store-category-image-02.jpg'},
    {id:4,name:'HOME APPLIANCES',image:'electronic-store-category-image-07.jpg'},
    {id:5,name:'KITCHEN APPLIANCES',image:'electronic-store-category-image-05.jpg'},
    {id:6,name:'PCs & LAPTOP',image:'electronic-store-category-image-03.jpg'},
    {id:7,name:'REFRIGERATOR',image:'electronic-store-category-image-04.jpg'},
    {id:8,name:'SMART HOME',image:'electronic-store-category-image-01.jpg'}
  ])
  return (
   
      <div style={{backgroundColor:'#ffff'}} className='content mt-32 mb-20'>
      <Row>
      {item.map((i)=>{
        return( 
      <Col xs="12" sm="6" md="4" lg="3">
      <a href='/' className='no-underline'>
      <Card key={i.id} className=' border-none'>
            <Card.Img variant="top" src={`/src/assets/${i.image}`} className='' />
            <Card.Body className=' place-items-center'>
              <Card.Title>{i.name}</Card.Title>
              <Card.Text>
              <footer className="blockquote-footer mt-1 text-sm" style={{fontSize: '0.875rem',lineHeight: '1.25rem' }}>
              PRODUCTS
          </footer>
              </Card.Text>
            </Card.Body>
          </Card>
      </a>
      </Col>
  
        )
      })}
      
      </Row>
    </div>
   
  
  )
}

export default Prodects
