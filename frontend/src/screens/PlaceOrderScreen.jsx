import { useState, useEffect } from 'react';
import { Container, Row, Col, ListGroup, Image } from 'react-bootstrap';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate, Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import { Elements } from '@stripe/react-stripe-js';
import { useCreateOrderPaymentIntentMutation, useCreateOrderMutation } from '../slices/ordersApiSlice';
import { clearCartItems } from '../slices/cartSlice';
import { stripePromise } from '../stripeConfig';
import StripeOrderCheckoutForm from '../components/StripeOrderCheckoutForm';
import Loader from '../components/Loader';
import Message from '../components/Message';

const PlaceOrderScreen = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const cart = useSelector((s) => s.cart);
  const { cartItems, shippingAddress, itemsPrice, shippingPrice, taxPrice, totalPrice } = cart;

  const [clientSecret, setClientSecret] = useState(null);
  const [paying, setPaying] = useState(false);
  const [serverTotals, setServerTotals] = useState(null);

  const [createOrderPaymentIntent] = useCreateOrderPaymentIntentMutation();
  const [createOrder] = useCreateOrderMutation();

  // Bez adrese ili sa praznom korpom ne sme se doći ovde direktno
  useEffect(() => {
    if (!shippingAddress?.address) {
      navigate('/shipping');
    } else if (cartItems.length === 0) {
      navigate('/shop');
    }
  }, [shippingAddress, cartItems, navigate]);

  // Tražimo Stripe Payment Intent na osnovu STVARNIH cena iz baze (backend ih ponovo računa)
  useEffect(() => {
    if (cartItems.length > 0 && shippingAddress?.address && !clientSecret) {
      const orderItems = cartItems.map((item) => ({
        product: item._id,
        name: item.name,
        qty: item.qty,
        image: item.image,
      }));

      createOrderPaymentIntent({ orderItems })
        .unwrap()
        .then((res) => {
          setClientSecret(res.clientSecret);
          setServerTotals(res);
        })
        .catch((err) => {
          toast.error(err?.data?.message || 'Greška pri pripremi plaćanja.');
        });
    }
  }, [cartItems, shippingAddress]);

  const handleOrderAfterPayment = async (paymentIntentId) => {
    try {
      const orderItems = cartItems.map((item) => ({
        product: item._id,
        name: item.name,
        qty: item.qty,
        image: item.image,
      }));

      const order = await createOrder({
        orderItems,
        shippingAddress,
        paymentIntentId,
      }).unwrap();

      dispatch(clearCartItems());
      toast.success('✅ Narudžbina uspešno kreirana!');
      navigate(`/order/${order._id}`);
    } catch (err) {
      toast.error(err?.data?.message || 'Plaćanje uspelo, ali narudžbina nije sačuvana. Kontaktiraj podršku.');
    }
    setPaying(false);
  };

  if (!shippingAddress?.address || cartItems.length === 0) return null;

  const displayTotal = serverTotals?.totalPrice ?? totalPrice;

  return (
    <Container className='py-5'>
      <p className='text-uppercase small fw-bold mb-1' style={{ color: 'var(--neon)', letterSpacing: '0.15em' }}>
        Korak 2 od 2
      </p>
      <h1 className='fw-bold display-6 mb-4'>Pregled <span style={{ color: 'var(--neon)' }}>narudžbine</span></h1>

      <Row className='g-4'>
        <Col lg={7}>
          <div className='card-dark p-4 mb-4'>
            <h6 className='fw-bold mb-2'>📍 Adresa dostave</h6>
            <p className='text-sub mb-0'>
              {shippingAddress.address}, {shippingAddress.city} {shippingAddress.postalCode}, {shippingAddress.country}
            </p>
          </div>

          <div className='card-dark p-4 mb-4'>
            <h6 className='fw-bold mb-3'>🛒 Artikli</h6>
            <ListGroup variant='flush'>
              {cartItems.map((item) => (
                <ListGroup.Item key={item._id} className='bg-transparent border-0 px-0' style={{ borderColor: 'rgba(255,255,255,0.06)' }}>
                  <Row className='align-items-center g-2'>
                    <Col xs={2}>
                      {item.image?.startsWith('http') ? (
                        <Image src={item.image} fluid rounded
                          onError={(e) => { e.target.onerror = null; e.target.src = `https://placehold.co/60x60/16181c/00ff88?text=${encodeURIComponent(item.name)}`; }}
                        />
                      ) : (item.image || '📦')}
                    </Col>
                    <Col xs={6}>
                      <Link to={`/product/${item._id}`} style={{ color: 'var(--text)', textDecoration: 'none' }}>{item.name}</Link>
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

          {clientSecret ? (
            <Elements stripe={stripePromise} options={{ clientSecret }}>
              <StripeOrderCheckoutForm
                total={displayTotal}
                clientSecret={clientSecret}
                onSuccess={handleOrderAfterPayment}
                paying={paying}
                setPaying={setPaying}
              />
            </Elements>
          ) : (
            <div className='card-dark p-4 text-center'>
              <Loader />
              <p className='text-sub small mt-2 mb-0'>Priprema sigurnog plaćanja...</p>
            </div>
          )}
        </Col>

        <Col lg={5}>
          <div className='card-dark p-4'>
            <h6 className='fw-bold mb-3'>Pregled cene</h6>
            <div className='d-flex justify-content-between mb-2'>
              <span className='text-sub'>Proizvodi</span>
              <span>{Number(serverTotals?.itemsPrice ?? itemsPrice).toLocaleString('sr-RS')} RSD</span>
            </div>
            <div className='d-flex justify-content-between mb-2'>
              <span className='text-sub'>Dostava</span>
              <span>
                {(serverTotals?.shippingPrice ?? Number(shippingPrice)) === 0
                  ? <span style={{ color: 'var(--neon)' }}>Besplatno</span>
                  : `${Number(serverTotals?.shippingPrice ?? shippingPrice).toLocaleString('sr-RS')} RSD`}
              </span>
            </div>
            <div className='d-flex justify-content-between mb-3'>
              <span className='text-sub'>PDV (20%)</span>
              <span>{Number(serverTotals?.taxPrice ?? taxPrice).toLocaleString('sr-RS')} RSD</span>
            </div>
            <hr style={{ borderColor: 'rgba(255,255,255,0.08)' }} />
            <div className='d-flex justify-content-between fw-black'>
              <span>Ukupno</span>
              <span style={{ color: 'var(--neon)', fontSize: '1.2rem' }}>{Number(displayTotal).toLocaleString('sr-RS')} RSD</span>
            </div>
            <div className='mt-3 p-2 text-center' style={{ background: 'rgba(0,255,136,0.05)', borderRadius: 8, fontSize: '0.75rem', color: 'var(--text-sub)' }}>
              🔒 Stripe sigurno plaćanje
            </div>
          </div>
        </Col>
      </Row>
    </Container>
  );
};

export default PlaceOrderScreen;
