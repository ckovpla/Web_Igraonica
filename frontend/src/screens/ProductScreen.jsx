import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Row, Col, Button, Form } from 'react-bootstrap';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'react-toastify';
import { addToCart } from '../slices/cartSlice';
import { useGetProductByIdQuery } from '../slices/productsApiSlice';
import Rating from '../components/Rating';
import Loader from '../components/Loader';
import Message from '../components/Message';

const ProductScreen = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [qty, setQty] = useState(1);
  const { data: product, isLoading, error } = useGetProductByIdQuery(id);

  const addToCartHandler = () => {
    dispatch(addToCart({ ...product, qty }));
    toast.success(`${product.name} dodat u korpu!`);
    navigate('/cart');
  };

  if (isLoading) return <Loader />;
  if (error) return <Message variant='danger'>Proizvod nije pronađen.</Message>;

  return (
    <div style={{ minHeight: '80vh' }} className='py-5'>
      <div style={{ maxWidth: 900, margin: '0 auto' }} className='px-3'>
        <button className='btn btn-outline-secondary btn-sm mb-4' onClick={() => navigate(-1)}>← Nazad</button>
        <Row className='g-4'>
          <Col md={5}>
            <div className='card-dark p-3' style={{ background: '#1a1c22' }}>
              <img src={product.image || `https://placehold.co/400x300/16181c/00ff88?text=${encodeURIComponent(product.name)}`}
                alt={product.name} style={{ width: '100%', maxHeight: 320, objectFit: 'contain' }}
                onError={(e) => { e.target.onerror = null; e.target.src = `https://placehold.co/400x300/16181c/00ff88?text=${encodeURIComponent(product.name)}`; }}
              />
            </div>
          </Col>
          <Col md={7}>
            <span className='badge mb-2' style={{ background: 'rgba(0,255,136,0.1)', color: 'var(--neon)', border: '1px solid var(--neon-dim)' }}>
              {product.category}
            </span>
            <h2 className='fw-bold mb-2'>{product.name}</h2>
            <Rating value={product.rating} text={`(${product.numReviews} recenzija)`} />
            <p className='text-sub mt-3 mb-4' style={{ lineHeight: 1.7 }}>{product.description}</p>
            <div className='card-dark p-4'>
              <div className='d-flex justify-content-between mb-3'>
                <span className='text-sub'>Cena:</span>
                <span className='fw-black fs-4' style={{ color: 'var(--neon)' }}>{Number(product.price).toLocaleString()} RSD</span>
              </div>
              <div className='d-flex justify-content-between mb-3'>
                <span className='text-sub'>Status:</span>
                {product.countInStock > 0
                  ? <span className='badge bg-success'>Na stanju ({product.countInStock})</span>
                  : <span className='badge bg-danger'>Nema na stanju</span>}
              </div>
              {product.countInStock > 0 && (
                <Form.Group className='mb-3'>
                  <Form.Label className='small fw-semibold'>Količina:</Form.Label>
                  <Form.Select className='form-control-dark' value={qty} onChange={(e) => setQty(Number(e.target.value))}>
                    {[...Array(Math.min(product.countInStock, 10)).keys()].map((x) => (
                      <option key={x + 1} value={x + 1}>{x + 1}</option>
                    ))}
                  </Form.Select>
                </Form.Group>
              )}
              <Button className='btn-neon border-0 w-100' disabled={product.countInStock === 0} onClick={addToCartHandler}>
                🛒 Dodaj u korpu
              </Button>
            </div>
          </Col>
        </Row>
      </div>
    </div>
  );
};

export default ProductScreen;
