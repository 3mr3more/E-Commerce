import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBasketShopping } from '@fortawesome/free-solid-svg-icons';
import { library } from '@fortawesome/fontawesome-svg-core';
import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Offcanvas from 'react-bootstrap/Offcanvas';

library.add(faBasketShopping);

function Cart() {
  const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  return (
    <>
      <a onClick={handleShow}>
          <FontAwesomeIcon icon={faBasketShopping} style={{color:'#ffff'}} className='fa-xl'/>
    
      </a>

      <Offcanvas show={show} onHide={handleClose} placement="end">
        <Offcanvas.Header closeButton>
          <Offcanvas.Title>Cart</Offcanvas.Title>
        </Offcanvas.Header>
        <Offcanvas.Body>
        No products in the cart.
        </Offcanvas.Body>
        <Button type="button" className="btn btn-cart" data-bs-dismiss="offcanvas">Continue Shopping</Button>

      </Offcanvas>
    </>
  );
}

export default Cart;