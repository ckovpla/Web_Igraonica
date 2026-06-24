import { Link, useNavigate } from 'react-router-dom';
import { Row, Col, Container, Button, Form, ListGroup, Image } from 'react-bootstrap';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart, removeFromCart } from '../slices/cartSlice';
import { toast } from 'react-toastify';
import Message from '../components/Message';

const CartScreen = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { cartItems, itemsPrice, shippingPrice, taxPrice, totalPrice } = useSelector((s) => s.cart);
  const { userInfo } = useSelector((s) => s.auth);

  const updateQtyHandler = (item, qty) => dispatch(addToCart({ ...item, qty }));
  const removeHandler = (id) => { dispatch(removeFromCart(id)); toast.info('Uklonjeno iz korpe.'); };
  const checkoutHandler = () => {
    if (!userInfo) navigate('/login?redirect=/shipping');
    else navigate('/shipping');
  };

  return (
    <Container className='py-5'>
      <h1 className='fw-bold display-6 mb-4'>Moja <span style={{ color: 'var(--neon)' }}>korpa</span></h1>

      {cartItems.length === 0 ? (
        <Message>
          Korpa je prazna. <Link to='/shop' style={{ color: 'var(--neon)' }}>Idi u prodavnicu →</Link>
        </Message>
      ) : (
        <Row className='g-4'>
          <Col lg={8}>
            <ListGroup variant='flush'>
              {cartItems.map((item) => (
                <ListGroup.Item key={item._id} className='card-dark mb-3 rounded' style={{ border: '1px solid var(--neon-dim)' }}>
                  <Row className='align-items-center g-2'>
                    <Col xs={3} md={2}>
                      <div className='d-flex align-items-center justify-content-center rounded'
                        style={{ height: 60, background: 'rgba(0,255,136,0.05)', fontSize: 36 }}>
                        {item.image?.startsWith('http')
                          ? <Image src={item.image} fluid rounded onError={(e) => { e.target.onerror = null; e.target.src = `https://placehold.co/100x100/16181c/00ff88?text=${encodeURIComponent(item.name)}`; }} />
                          : item.image || '📦'}
                      </div>
                    </Col>
                    <Col xs={9} md={4}>
                      <Link to={`/product/${item._id}`} className='fw-semibold' style={{ color: 'var(--text)', textDecoration: 'none' }}>
                        {item.name}
                      </Link>
                    </Col>
                    <Col xs={4} md={2} className='fw-black' style={{ color: 'var(--neon)' }}>
                      {Number(item.price).toLocaleString('sr-RS')} RSD
                    </Col>
                    <Col xs={4} md={2}>
                      <Form.Select size='sm' className='form-control-dark' value={item.qty}
                        onChange={(e) => updateQtyHandler(item, Number(e.target.value))}>
                        {[...Array(Math.min(item.countInStock, 10)).keys()].map((x) => (
                          <option key={x + 1} value={x + 1}>{x + 1}</option>
                        ))}
                      </Form.Select>
                    </Col>
                    <Col xs={4} md={2} className='text-end'>
                      <Button variant='outline-danger' size='sm' onClick={() => removeHandler(item._id)}>✕</Button>
                    </Col>
                  </Row>
                </ListGroup.Item>
              ))}
            </ListGroup>
          </Col>

          <Col lg={4}>
            <div className='card-dark'>
              <h5 className='fw-bold mb-4'>Pregled narudžbine</h5>
              <div className='d-flex justify-content-between mb-2'>
                <span className='text-sub'>Proizvodi</span>
                <span>{Number(itemsPrice).toLocaleString('sr-RS')} RSD</span>
              </div>
              <div className='d-flex justify-content-between mb-2'>
                <span className='text-sub'>Dostava</span>
                <span>{shippingPrice === '0.00' ? <span style={{ color: 'var(--neon)' }}>Besplatno</span> : `${Number(shippingPrice).toLocaleString('sr-RS')} RSD`}</span>
              </div>
              <div className='d-flex justify-content-between mb-3'>
                <span className='text-sub'>PDV (20%)</span>
                <span>{Number(taxPrice).toLocaleString('sr-RS')} RSD</span>
              </div>
              <hr style={{ borderColor: 'var(--neon-dim)' }} />
              <div className='d-flex justify-content-between mb-4 fw-black'>
                <span>Ukupno</span>
                <span style={{ color: 'var(--neon)', fontSize: '1.2rem' }}>{Number(totalPrice).toLocaleString('sr-RS')} RSD</span>
              </div>
              <Button className='btn-neon w-100 border-0 py-2' onClick={checkoutHandler}>
                Nastavi na plaćanje →
              </Button>
            </div>
          </Col>
        </Row>
      )}
    </Container>
  );
};

export default CartScreen;
