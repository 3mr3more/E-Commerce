import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faTruck } from '@fortawesome/free-solid-svg-icons';
import { faComment } from '@fortawesome/free-solid-svg-icons';
import { faRotateRight } from '@fortawesome/free-solid-svg-icons';
import { faCreditCard } from '@fortawesome/free-solid-svg-icons'; 
import { faBasketShopping } from '@fortawesome/free-solid-svg-icons';
import { library } from '@fortawesome/fontawesome-svg-core';
import React from 'react'
import { Button, Col, Container, Image, Row } from 'react-bootstrap'
import Card from 'react-bootstrap/Card';



library.add(faTruck,faComment,faRotateRight,faCreditCard,faBasketShopping);

function HeadPoster() {
  return (
    <div className='posterhead'>
    <div className='shopnow min-w-[25%]'>
    <div >
    <p><Image src='public/electronic-store-brand-logo-00.png'></Image></p>
    <h2>The best home entertainment system is here</h2>
    <p>Sit diam odio eget rhoncus volutpat est nibh velit posuere egestas.</p>
    <Button variant="link">Shop now</Button>
    </div>
    </div>
    <Container className='features'>
<Row>
      <Col xs="6" sm="6" md="6" lg="3" className="my-4">
    <Row >
      <Col md="2">
      <FontAwesomeIcon icon={faTruck} style={{color:'#0573f0'}} className='fa-2xl pt-3'/>
      </Col>
      <Col  md="10">
         <Card.Body>
        <blockquote className="blockquote mb-0">
          <p>
          Free shipping
          </p>
          <footer className="blockquote-footer">
          When you spend $80 or more
          </footer>
        </blockquote>
      </Card.Body>
      </Col>
    </Row>

      </Col>
      <Col xs="6" sm="6" md="6" lg="3" className="my-4 line">
    <Row >
      <Col md="2">
      <FontAwesomeIcon icon={faComment} style={{color:'#0573f0'}} className='fa-2xl pt-3'/>
      </Col>
      <Col  md="10">
         <Card.Body>
        <blockquote className="blockquote mb-0">
          <p>
          We are available 24/7
          </p>
          <footer className="blockquote-footer">
          Need help? contact us anytime
          </footer>
        </blockquote>
      </Card.Body>
     </Col>
    </Row>
      </Col>
      <Col xs="6" sm="6" md="6" lg="3" className="my-4 line">
      <Row >
      <Col md="2">
      <FontAwesomeIcon icon={faRotateRight} flip="horizontal" style={{color:'#0573f0'}} className='fa-2xl pt-3'/>
      </Col>
      <Col  md="10">
         <Card.Body>
        <blockquote className="blockquote mb-0">
          <p>
          Satisfied or return
          </p>
          <footer className="blockquote-footer">
          Easy 30-day return policy
          </footer>
        </blockquote>
      </Card.Body>
       </Col>
    </Row>
      </Col>
    
      <Col xs="6" sm="6" md="6" lg="3" className="my-4 line">
    <Row>
      <Col md="2">
      <FontAwesomeIcon icon={faCreditCard} style={{color:'#0573f0'}} className='fa-2xl pt-3'/>
      </Col>
      <Col  md="10">
         <Card.Body>
        <blockquote className="blockquote mb-0">
          <p>
          100% secure payments
          </p>
          <footer className="blockquote-footer">
          Visa, Mastercard, Stripe, PayPal
          </footer>
        </blockquote>
      </Card.Body>
      </Col>
   </Row>
      </Col>
</Row>
    </Container>
    </div>
  )
}

export default HeadPoster
