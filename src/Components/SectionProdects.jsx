import React, { useState } from 'react'
import { Button, Card, Col, Row } from 'react-bootstrap'

function SectionProdects({item,name}) {
   
      return (
       
          <div style={{backgroundColor:'#ffff'}} className='content mb-20 px-4 py-4 shadow-[0_12px_0px_-6px_rgba(0,0,0,0.04)]'>
          <Row>
          <div className='flex'>
          <h3 className='font-semibold'>{name}</h3>
          <Button variant="link" className='no-underline font-bold text-lg'>See more</Button>
          </div>
          {item.map((i)=>{
            return( 
          <Col xs="12" sm="6" md="4" lg="3">
          <a href='/' className='no-underline'>
          <Card key={i.id} className=' border-none '>
          <div className=''>
                <Card.Img variant="top" src={`/src/assets/${i.image}`} style={{transition: 'filter .6s, opacity .6s, transform .6s'}} />
          </div>
                <Card.Body className=''>
                  <Card.Title>
                  ⭐⭐⭐⭐⭐
                  </Card.Title>
                  <Card.Title className='text-sm'>Home Speaker 500: Smart Bluetooth Speaker with Alexa Voice Control Built-In, White</Card.Title>
                  <Card.Text>
                  <div>
          <span className="blockquote-footer line-through mr-2">
                 $249.00
          </span>
          <span>
                     $219.00
            </span>
            </div>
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

export default SectionProdects
