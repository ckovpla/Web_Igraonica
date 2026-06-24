import { useState } from 'react';
import { Form, Button, Container, Row, Col } from 'react-bootstrap';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { saveShippingAddress } from '../slices/cartSlice';
import FormContainer from '../components/FormContainer';

const ShippingScreen = () => {
  const cart = useSelector((s) => s.cart);
  const { shippingAddress, cartItems } = cart;

  const [address, setAddress] = useState(shippingAddress?.address || '');
  const [city, setCity] = useState(shippingAddress?.city || '');
  const [postalCode, setPostalCode] = useState(shippingAddress?.postalCode || '');
  const [country, setCountry] = useState(shippingAddress?.country || 'Srbija');

  const dispatch = useDispatch();
  const navigate = useNavigate();

  // Ako je korpa prazna (npr. korisnik je direktno otkucao /shipping), vrati ga u shop
  if (cartItems.length === 0) {
    navigate('/shop');
    return null;
  }

  const submitHandler = (e) => {
    e.preventDefault();

    if (!address.trim() || !city.trim() || !postalCode.trim() || !country.trim()) {
      toast.error('Popuni sva polja.');
      return;
    }

    dispatch(saveShippingAddress({ address, city, postalCode, country }));
    toast.success('Adresa sačuvana!');
    navigate('/placepayment');
  };

  return (
    <Container className='py-5'>
      <FormContainer>
        <div className='card-dark p-4'>
          <p className='text-uppercase small fw-bold mb-1' style={{ color: 'var(--neon)', letterSpacing: '0.15em' }}>
            Korak 1 od 2
          </p>
          <h2 className='fw-bold mb-4'>Adresa <span style={{ color: 'var(--neon)' }}>dostave</span></h2>

          <Form onSubmit={submitHandler}>
            <Form.Group className='mb-3'>
              <Form.Label className='small fw-semibold'>Adresa</Form.Label>
              <Form.Control
                className='form-control-dark'
                placeholder='Ulica i broj'
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                required
              />
            </Form.Group>

            <Row className='g-3 mb-3'>
              <Col md={6}>
                <Form.Label className='small fw-semibold'>Grad</Form.Label>
                <Form.Control
                  className='form-control-dark'
                  placeholder='Novi Sad'
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  required
                />
              </Col>
              <Col md={6}>
                <Form.Label className='small fw-semibold'>Poštanski broj</Form.Label>
                <Form.Control
                  className='form-control-dark'
                  placeholder='21000'
                  value={postalCode}
                  onChange={(e) => setPostalCode(e.target.value)}
                  required
                />
              </Col>
            </Row>

            <Form.Group className='mb-4'>
              <Form.Label className='small fw-semibold'>Država</Form.Label>
              <Form.Control
                className='form-control-dark'
                placeholder='Srbija'
                value={country}
                onChange={(e) => setCountry(e.target.value)}
                required
              />
            </Form.Group>

            <button type='submit' className='btn btn-neon border-0 w-100 py-2'>
              Nastavi na plaćanje →
            </button>
          </Form>
        </div>
      </FormContainer>
    </Container>
  );
};

export default ShippingScreen;
