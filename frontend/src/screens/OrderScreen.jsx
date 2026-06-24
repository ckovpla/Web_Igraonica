import { Container, Row, Col, ListGroup, Image, Badge } from 'react-bootstrap';
import { useParams, Link } from 'react-router-dom';
import { useGetOrderByIdQuery } from '../slices/ordersApiSlice';
import Loader from '../components/Loader';
import Message from '../components/Message';

const OrderScreen = () => {
  const { id } = useParams();
  const { data: order, isLoading, error } = useGetOrderByIdQuery(id);

  if (isLoading) return <Container className='py-5'><Loader /></Container>;

  if (error) return (
    <Container className='py-5'>
      <Message variant='danger'>{error?.data?.message || 'Narudžbina nije pronađena.'}</Message>
    </Container>
  );

  return (
    <Container className='py-5'>
      <div className='text-center mb-5'>
        <div style={{ fontSize: 56 }}>✅</div>
        <h1 className='fw-bold mt-3'>Narudžbina <span style={{ color: 'var(--neon)' }}>potvrđena</span></h1>
        <p className='text-sub'>Broj narudžbine: <code style={{ color: 'var(--neon)' }}>{order._id}</code></p>
      </div>

      <Row className='g-4'>
        <Col lg={7}>
          <div className='card-dark p-4 mb-4'>
            <h6 className='fw-bold mb-2'>📍 Adresa dostave</h6>
            <p className='text-sub mb-2'>
              {order.shippingAddress.address}, {order.shippingAddress.city} {order.shippingAddress.postalCode}, {order.shippingAddress.country}
            </p>
            <Badge bg={order.isDelivered ? 'success' : 'secondary'}>
              {order.isDelivered ? `Isporučeno ${new Date(order.deliveredAt).toLocaleDateString('sr-RS')}` : 'U pripremi za isporuku'}
            </Badge>
          </div>

          <div className='card-dark p-4 mb-4'>
            <h6 className='fw-bold mb-2'>💳 Plaćanje</h6>
            <Badge bg={order.isPaid ? 'success' : 'danger'}>
              {order.isPaid ? `Plaćeno ${new Date(order.paidAt).toLocaleDateString('sr-RS')}` : 'Nije plaćeno'}
            </Badge>
          </div>

          <div className='card-dark p-4'>
            <h6 className='fw-bold mb-3'>🛒 Artikli</h6>
            <ListGroup variant='flush'>
              {order.orderItems.map((item, idx) => (
                <ListGroup.Item key={idx} className='bg-transparent border-0 px-0' style={{ borderColor: 'rgba(255,255,255,0.06)' }}>
                  <Row className='align-items-center g-2'>
                    <Col xs={2}>
                      {item.image?.startsWith('http') ? (
                        <Image src={item.image} fluid rounded
                          onError={(e) => { e.target.onerror = null; e.target.src = `https://placehold.co/60x60/16181c/00ff88?text=${encodeURIComponent(item.name)}`; }}
                        />
                      ) : (item.image || '📦')}
                    </Col>
                    <Col xs={6}>
                      <Link to={`/product/${item.product}`} style={{ color: 'var(--text)', textDecoration: 'none' }}>{item.name}</Link>
                    </Col>
                    <Col xs={2} className='text-sub'>{item.qty} x</Col>
                    <Col xs={2} className='text-end fw-semibold' style={{ color: 'var(--neon)' }}>
                      {(item.qty * item.price).toLocaleString('sr-RS')} RSD
                    </Col>
                  </Row>
                </ListGroup.Item>
              ))}
            </ListGroup>
          </div>
        </Col>

        <Col lg={5}>
          <div className='card-dark p-4'>
            <h6 className='fw-bold mb-3'>Pregled cene</h6>
            <div className='d-flex justify-content-between mb-2'>
              <span className='text-sub'>Proizvodi</span>
              <span>{Number(order.itemsPrice).toLocaleString('sr-RS')} RSD</span>
            </div>
            <div className='d-flex justify-content-between mb-2'>
              <span className='text-sub'>Dostava</span>
              <span>{Number(order.shippingPrice) === 0 ? <span style={{ color: 'var(--neon)' }}>Besplatno</span> : `${Number(order.shippingPrice).toLocaleString('sr-RS')} RSD`}</span>
            </div>
            <div className='d-flex justify-content-between mb-3'>
              <span className='text-sub'>PDV</span>
              <span>{Number(order.taxPrice).toLocaleString('sr-RS')} RSD</span>
            </div>
            <hr style={{ borderColor: 'rgba(255,255,255,0.08)' }} />
            <div className='d-flex justify-content-between fw-black'>
              <span>Ukupno</span>
              <span style={{ color: 'var(--neon)', fontSize: '1.2rem' }}>{Number(order.totalPrice).toLocaleString('sr-RS')} RSD</span>
            </div>
          </div>
          <Link to='/shop' className='btn btn-outline-secondary w-100 mt-3'>← Nastavi kupovinu</Link>
        </Col>
      </Row>
    </Container>
  );
};

export default OrderScreen;
