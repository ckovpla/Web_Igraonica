import { useState } from 'react';
import { Row, Col, Container, Form, Button } from 'react-bootstrap';
import { useSelector, useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import { addToCart } from '../slices/cartSlice';
import { useGetProductsQuery, useCreateProductMutation } from '../slices/productsApiSlice';
import Rating from '../components/Rating';
import Loader from '../components/Loader';
import Message from '../components/Message';

const CATEGORIES = ['Sve', 'Miševi', 'Tastature', 'Slušalice', 'Monitori', 'Podloge', 'Streaming'];
const EMOJI = { Miševi: '🖱️', Tastature: '⌨️', Slušalice: '🎧', Monitori: '🖥️', Podloge: '🟫', Streaming: '🎛️' };
const EMPTY = { name: '', category: 'Miševi', price: '', description: '', countInStock: '' };

const ProductCard = ({ product, onAddToCart }) => (
  <div className='card-dark h-100' style={{ padding: 0, overflow: 'hidden' }}>
    <Link to={`/product/${product._id}`} style={{ textDecoration: 'none' }}>
      <div style={{ height: 200, overflow: 'hidden', background: '#1a1c22' }}>
        <img src={product.image || `https://placehold.co/300x200/16181c/00ff88?text=${encodeURIComponent(product.name)}`}
          alt={product.name}
          style={{ width: '100%', height: '100%', objectFit: 'contain', padding: 12, transition: 'transform 0.3s' }}
          onMouseOver={(e) => e.target.style.transform = 'scale(1.05)'}
          onMouseOut={(e) => e.target.style.transform = 'scale(1)'}
          onError={(e) => { e.target.onerror = null; e.target.src = `https://placehold.co/300x200/16181c/00ff88?text=${encodeURIComponent(product.name)}`; }}
        />
      </div>
    </Link>
    <div className='p-3'>
      <span className='badge mb-2' style={{ background: 'rgba(255,255,255,0.07)', color: 'var(--text-sub)', fontSize: '0.7rem' }}>
        {EMOJI[product.category]} {product.category}
      </span>
      <Link to={`/product/${product._id}`} style={{ textDecoration: 'none' }}>
        <h6 className='fw-bold mb-1' style={{ color: 'var(--text)' }}>{product.name}</h6>
      </Link>
      <Rating value={product.rating} text={`(${product.numReviews})`} />
      <p className='text-sub small mt-2 mb-3' style={{ fontSize: '0.78rem', lineHeight: 1.5 }}>{product.description}</p>
      <div className='d-flex justify-content-between align-items-center mt-auto'>
        <span className='fw-black fs-5' style={{ color: 'var(--neon)' }}>{Number(product.price).toLocaleString()} RSD</span>
        {product.countInStock > 0
          ? <button className='btn btn-neon border-0 btn-sm' onClick={() => onAddToCart(product)}>+ Korpa</button>
          : <span className='badge bg-danger'>Nema na stanju</span>}
      </div>
    </div>
  </div>
);

const ShopScreen = () => {
  const { userInfo } = useSelector((s) => s.auth);
  const dispatch = useDispatch();
  const [category, setCategory] = useState('');
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState('default');
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(EMPTY);

  const { data: products, isLoading, error } = useGetProductsQuery({ keyword: search, category });
  const [createProduct, { isLoading: creating }] = useCreateProductMutation();

  const sorted = [...(products || [])].sort((a, b) => {
    if (sortBy === 'price-asc') return a.price - b.price;
    if (sortBy === 'price-desc') return b.price - a.price;
    return 0;
  });

  const handleAddToCart = (product) => {
    dispatch(addToCart({ ...product, qty: 1 }));
    toast.success(`${product.name} dodat u korpu!`);
  };

  const handleAddProduct = async (e) => {
    e.preventDefault();
    try {
      await createProduct({ ...form, price: Number(form.price), countInStock: Number(form.countInStock) }).unwrap();
      toast.success(`"${form.name}" dodat u katalog!`);
      setForm(EMPTY);
      setShowForm(false);
    } catch (err) {
      toast.error(err?.data?.message || 'Greška pri dodavanju');
    }
  };

  return (
    <Container className='py-5'>
      <div className='d-flex justify-content-between align-items-start mb-5 flex-wrap gap-3'>
        <div>
          <p className='text-uppercase small fw-bold mb-1' style={{ color: 'var(--neon)', letterSpacing: '0.2em' }}>Prodavnica</p>
          <h1 className='fw-bold display-5'>Gaming <span style={{ color: 'var(--neon)' }}>oprema</span></h1>
          <p className='text-sub mb-0'>Pronađi savršenu periferiju za tvoj setup.</p>
        </div>
        {userInfo && (
          <Button className='btn-neon border-0' onClick={() => setShowForm(!showForm)}>
            {showForm ? '✕ Zatvori' : '+ Dodaj opremu'}
          </Button>
        )}
      </div>

      {showForm && userInfo && (
        <div className='card-dark mb-5' style={{ border: '1px solid var(--neon-dim)' }}>
          <h5 className='fw-bold mb-3'>Dodaj novu opremu</h5>
          <Form onSubmit={handleAddProduct}>
            <Row className='g-3'>
              <Col md={6}>
                <Form.Label className='small fw-semibold'>Naziv *</Form.Label>
                <Form.Control className='form-control-dark' placeholder='npr. Razer DeathAdder V3'
                  value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
              </Col>
              <Col md={3}>
                <Form.Label className='small fw-semibold'>Kategorija</Form.Label>
                <Form.Select className='form-control-dark' value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value })}>
                  {CATEGORIES.filter((c) => c !== 'Sve').map((c) => <option key={c}>{c}</option>)}
                </Form.Select>
              </Col>
              <Col md={3}>
                <Form.Label className='small fw-semibold'>Cena (RSD) *</Form.Label>
                <Form.Control type='number' className='form-control-dark' placeholder='0' min='0'
                  value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} required />
              </Col>
              <Col md={9}>
                <Form.Label className='small fw-semibold'>Opis</Form.Label>
                <Form.Control className='form-control-dark' placeholder='Kratki opis...'
                  value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
              </Col>
              <Col md={3}>
                <Form.Label className='small fw-semibold'>Količina *</Form.Label>
                <Form.Control type='number' className='form-control-dark' placeholder='0' min='0'
                  value={form.countInStock} onChange={(e) => setForm({ ...form, countInStock: e.target.value })} required />
              </Col>
            </Row>
            <div className='mt-3 d-flex gap-2'>
              <Button type='submit' className='btn-neon border-0' disabled={creating}>
                {creating ? 'Dodavanje...' : 'Dodaj u katalog'}
              </Button>
              <Button variant='outline-secondary' onClick={() => { setShowForm(false); setForm(EMPTY); }}>Otkaži</Button>
            </div>
          </Form>
        </div>
      )}

      <Row className='g-3 mb-4 align-items-center'>
        <Col md={5}>
          <Form.Control className='form-control-dark' placeholder='🔍  Pretraži opremu...'
            value={search} onChange={(e) => setSearch(e.target.value)} />
        </Col>
        <Col md={4}>
          <Form.Select className='form-control-dark' value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
            <option value='default'>Sortiraj: Podrazumevano</option>
            <option value='price-asc'>Cena: rastuće ↑</option>
            <option value='price-desc'>Cena: opadajuće ↓</option>
          </Form.Select>
        </Col>
        <Col md={3} className='text-sub small'>{sorted.length} proizvoda</Col>
      </Row>

      <div className='d-flex gap-2 flex-wrap mb-4'>
        {CATEGORIES.map((cat) => (
          <Button key={cat} size='sm'
            className={category === (cat === 'Sve' ? '' : cat) ? 'btn-neon border-0' : ''}
            variant={category === (cat === 'Sve' ? '' : cat) ? undefined : 'outline-secondary'}
            onClick={() => setCategory(cat === 'Sve' ? '' : cat)}>
            {EMOJI[cat] || ''} {cat}
          </Button>
        ))}
      </div>

      {isLoading ? <Loader /> : error ? (
        <Message variant='danger'>Greška pri učitavanju. Proverite da li backend radi.</Message>
      ) : sorted.length === 0 ? (
        <div className='text-center py-5 text-sub'><div style={{ fontSize: 48 }}>🔍</div><p className='mt-3'>Nema pronađenih proizvoda.</p></div>
      ) : (
        <Row className='g-4'>
          {sorted.map((p) => (
            <Col key={p._id} sm={12} md={6} lg={4}>
              <ProductCard product={p} onAddToCart={handleAddToCart} />
            </Col>
          ))}
        </Row>
      )}
    </Container>
  );
};

export default ShopScreen;
