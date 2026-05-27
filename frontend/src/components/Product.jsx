import { Card } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import Rating from './Rating';

const Product = ({ product }) => (
  <Card className='card-dark h-100' style={{ padding: 0, overflow: 'hidden' }}>
    <Link to={`/product/${product._id}`}>
      <div
        className='d-flex align-items-center justify-content-center'
        style={{ height: 180, background: 'rgba(0,255,136,0.04)', fontSize: 80, borderBottom: '1px solid var(--neon-dim)' }}
      >
        {product.image?.startsWith('http') ? (
          <Card.Img src={product.image} style={{ height: 180, objectFit: 'cover' }} />
        ) : (
          product.image || '📦'
        )}
      </div>
    </Link>

    <Card.Body className='d-flex flex-column p-3'>
      <Link to={`/product/${product._id}`} style={{ textDecoration: 'none' }}>
        <Card.Title className='fw-bold text-white mb-1' style={{ fontSize: '0.95rem' }}>
          {product.name}
        </Card.Title>
      </Link>

      <div className='mb-2'>
        <Rating value={product.rating} text={`${product.numReviews} recenzija`} />
      </div>

      <Card.Text as='h5' className='mt-auto mb-0 fw-black' style={{ color: 'var(--neon)' }}>
        {Number(product.price).toLocaleString('sr-RS')} RSD
      </Card.Text>
    </Card.Body>
  </Card>
);

export default Product;
