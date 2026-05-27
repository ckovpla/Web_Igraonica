import { useState } from 'react';
import { Row, Col, Container, Form, Button } from 'react-bootstrap';
import { useSelector, useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import { addToCart } from '../slices/cartSlice';
import Rating from '../components/Rating';

const CATEGORIES = ['Sve', 'Miševi', 'Tastature', 'Slušalice', 'Monitori', 'Podloge', 'Streaming'];
const EMOJI_BY_CAT = { Miševi: '🖱️', Tastature: '⌨️', Slušalice: '🎧', Monitori: '🖥️', Podloge: '🟫', Streaming: '🎛️' };
const EMPTY_FORM = { name: '', category: 'Miševi', price: '', description: '', countInStock: '' };

const MOCK_PRODUCTS = [
  { _id: '1', name: 'Logitech G Pro X Superlight 2', category: 'Miševi', price: 9990, countInStock: 8, rating: 4.9, numReviews: 124, description: 'Profesionalni gaming miš, 60g, HERO 25K senzor.', image: 'https://www.gamecentar.rs/media/catalog/product/cache/5eb27f4fa5c0a81e6507e060bb742f2d/6/1/61460-logitech-g-pro-x-superlight-2-lightspeed-mis.jpg' },
  { _id: '2', name: 'Razer BlackWidow V4 Pro', category: 'Tastature', price: 19990, countInStock: 5, rating: 4.7, numReviews: 89, description: 'Mehanička tastatura sa Razer Green switchevima i RGB osvetljenjem.', image: 'https://www.gamecentar.rs/media/catalog/product/cache/fd56078e9d935ae1094b0948aee087e5/3/6/36856-tastatura-razer-blackwidow-v4-pro-rgb-cena-prodaja.webp' },
  { _id: '3', name: 'HyperX Cloud Alpha S', category: 'Slušalice', price: 12490, countInStock: 12, rating: 4.8, numReviews: 203, description: 'Gaming slušalice sa 7.1 surround zvukom i memorijskom penom.', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSN2AnzhBr4Ve6RhYJ2fM1PY8VDjT56VlNGgw&s' },
  { _id: '4', name: 'ASUS ROG Swift PG279QM', category: 'Monitori', price: 74990, countInStock: 3, rating: 4.9, numReviews: 67, description: '27" 1440p 240Hz IPS Gaming Monitor, G-Sync Compatible.', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQNB-frLuicIv8VIX1cH_59GXpoWBDPmG55Ng&s' },
  { _id: '5', name: 'SteelSeries QcK Heavy XXL', category: 'Podloge', price: 4990, countInStock: 20, rating: 4.6, numReviews: 445, description: 'XXL gaming podloga, 900x400mm, debljina 6mm.', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRtv0ihRCrsPEdv4qZBDzrRUEcSvnEf3zmEJw&s' },
  { _id: '6', name: 'Elgato Stream Deck MK.2', category: 'Streaming', price: 16990, countInStock: 6, rating: 4.8, numReviews: 312, description: '15 LCD tastera za kontrolu streama, scene i audio.', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQyPkUf_jwGXeaEztkx-9u7l_FrtSmebE08ng&s' },
  { _id: '7', name: 'Logitech G502 X Plus', category: 'Miševi', price: 11990, countInStock: 9, rating: 4.7, numReviews: 178, description: 'Wireless gaming miš sa LIGHTFORCE hibridnim switchevima.', image: 'https://www.games.rs/files/images/product/Mis-Logitech-G502-X-Plus-Wireless-Black-cena-prodaja-Srbija-HMI00424-0.jpg.webp' },
  { _id: '8', name: 'Corsair K100 RGB', category: 'Tastature', price: 24990, countInStock: 4, rating: 4.8, numReviews: 156, description: 'Flagship mehanička tastatura sa OPX optičkim switchevima. iCUE kontroler, 4000Hz hyper-polling, per-key RGB.', image: 'https://www.gamecentar.rs/media/catalog/product/cache/fd56078e9d935ae1094b0948aee087e5/3/3/33512-corsair-k100-rgb-6.webp' },
  { _id: '9', name: 'Sony WH-1000XM5', category: 'Slušalice', price: 34990, countInStock: 7, rating: 4.9, numReviews: 892, description: 'Premium bežične slušalice sa najboljim ANC-om na tržištu.', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRms5HcciwO8ITybBVpDvOPEnQWiO1ivKiGJA&s' },
];

const ProductCard = ({ product, onAddToCart }) => (
  <div className='card-dark h-100' style={{ padding: 0, overflow: 'hidden' }}>
    <Link to={`/product/${product._id}`} style={{ textDecoration: 'none' }}>
      <div style={{ height: 200, overflow: 'hidden', background: '#1a1c22' }}>
        <img src={product.image} alt={product.name}
          style={{ width: '100%', height: '100%', objectFit: 'contain', padding: 12, transition: 'transform 0.3s' }}
          onError={e => { e.target.src = `https://placehold.co/300x200/16181c/00ff88?text=${encodeURIComponent(product.name)}`; }}
          onMouseOver={e => e.target.style.transform = 'scale(1.05)'}
          onMouseOut={e => e.target.style.transform = 'scale(1)'}
        />
      </div>
    </Link>
    <div className='p-3'>
      <span className='badge mb-2' style={{ background: 'rgba(255,255,255,0.07)', color: 'var(--text-sub)', fontSize: '0.7rem' }}>
        {EMOJI_BY_CAT[product.category]} {product.category}
      </span>
      <Link to={`/product/${product._id}`} style={{ textDecoration: 'none' }}>
        <h6 className='fw-bold mb-1' style={{ color: 'var(--text)' }}>{product.name}</h6>
      </Link>
      <Rating value={product.rating} text={`(${product.numReviews})`} />
      <p className='text-sub small mt-2 mb-3' style={{ fontSize: '0.78rem', lineHeight: 1.5 }}>{product.description}</p>
      <div className='d-flex justify-content-between align-items-center mt-auto'>
        <span className='fw-black fs-5' style={{ color: 'var(--neon)' }}>{product.price.toLocaleString()} RSD</span>
        {product.countInStock > 0 ? (
          <button className='btn btn-neon border-0 btn-sm' onClick={() => onAddToCart(product)}>
            + Korpa
          </button>
        ) : (
          <span className='badge bg-danger'>Nema na stanju</span>
        )}
      </div>
    </div>
  </div>
);

const ShopScreen = () => {
  const { userInfo } = useSelector((state) => state.auth);
  const dispatch = useDispatch();

  const [products, setProducts] = useState(MOCK_PRODUCTS);
  const [category, setCategory] = useState('Sve');
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState('default');
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(EMPTY_FORM);

  const filtered = products
    .filter(p => category === 'Sve' || p.category === category)
    .filter(p => p.name.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      return 0;
    });

  const handleAddToCart = (product) => {
    dispatch(addToCart({ ...product, qty: 1 }));
    toast.success(`${product.name} dodat u korpu!`);
  };

  const handleAddProduct = (e) => {
    e.preventDefault();
    if (!form.name || !form.price || !form.countInStock) {
      toast.error('Naziv, cena i količina su obavezni.');
      return;
    }
    const newProduct = {
      _id: Date.now().toString(),
      ...form,
      price: Number(form.price),
      countInStock: Number(form.countInStock),
      image: '',
      rating: 0,
      numReviews: 0,
    };
    setProducts(prev => [newProduct, ...prev]);
    toast.success(`"${form.name}" dodat u katalog!`);
    setForm(EMPTY_FORM);
    setShowForm(false);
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
          <h5 className='fw-bold mb-3'>Dodaj novu opremu u katalog</h5>
          <Form onSubmit={handleAddProduct}>
            <Row className='g-3'>
              <Col md={6}>
                <Form.Label className='small fw-semibold'>Naziv *</Form.Label>
                <Form.Control className='form-control-dark' placeholder='npr. Razer DeathAdder V3'
                  value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required />
              </Col>
              <Col md={3}>
                <Form.Label className='small fw-semibold'>Kategorija</Form.Label>
                <Form.Select className='form-control-dark' value={form.category}
                  onChange={e => setForm({ ...form, category: e.target.value })}>
                  {CATEGORIES.filter(c => c !== 'Sve').map(c => <option key={c}>{c}</option>)}
                </Form.Select>
              </Col>
              <Col md={3}>
                <Form.Label className='small fw-semibold'>Cena (RSD) *</Form.Label>
                <Form.Control type='number' className='form-control-dark' placeholder='0' min='0'
                  value={form.price} onChange={e => setForm({ ...form, price: e.target.value })} required />
              </Col>
              <Col md={9}>
                <Form.Label className='small fw-semibold'>Opis</Form.Label>
                <Form.Control className='form-control-dark' placeholder='Kratki opis proizvoda...'
                  value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} />
              </Col>
              <Col md={3}>
                <Form.Label className='small fw-semibold'>Količina *</Form.Label>
                <Form.Control type='number' className='form-control-dark' placeholder='0' min='0'
                  value={form.countInStock} onChange={e => setForm({ ...form, countInStock: e.target.value })} required />
              </Col>
            </Row>
            <div className='mt-3 d-flex gap-2'>
              <Button type='submit' className='btn-neon border-0'>Dodaj u katalog</Button>
              <Button variant='outline-secondary' onClick={() => { setShowForm(false); setForm(EMPTY_FORM); }}>Otkaži</Button>
            </div>
          </Form>
        </div>
      )}

      <Row className='g-3 mb-4 align-items-center'>
        <Col md={5}>
          <Form.Control className='form-control-dark' placeholder='🔍  Pretraži opremu...'
            value={search} onChange={e => setSearch(e.target.value)} />
        </Col>
        <Col md={4}>
          <Form.Select className='form-control-dark' value={sortBy} onChange={e => setSortBy(e.target.value)}>
            <option value='default'>Sortiraj: Podrazumevano</option>
            <option value='price-asc'>Cena: rastuće ↑</option>
            <option value='price-desc'>Cena: opadajuće ↓</option>
          </Form.Select>
        </Col>
        <Col md={3} className='text-sub small'>{filtered.length} proizvoda</Col>
      </Row>

      <div className='d-flex gap-2 flex-wrap mb-4'>
        {CATEGORIES.map(cat => (
          <Button key={cat} size='sm'
            className={category === cat ? 'btn-neon border-0' : ''}
            variant={category === cat ? undefined : 'outline-secondary'}
            onClick={() => setCategory(cat)}>
            {EMOJI_BY_CAT[cat] || ''} {cat}
          </Button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className='text-center py-5 text-sub'>
          <div style={{ fontSize: 48 }}>🔍</div>
          <p className='mt-3'>Nema pronađenih proizvoda.</p>
        </div>
      ) : (
        <Row className='g-4'>
          {filtered.map(p => (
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
