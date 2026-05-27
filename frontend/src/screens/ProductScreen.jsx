import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Row, Col, Button, Form } from 'react-bootstrap';
import { useDispatch } from 'react-redux';
import { toast } from 'react-toastify';
import { addToCart } from '../slices/cartSlice';
import Rating from '../components/Rating';

// Isti mock proizvodi kao u ShopScreen
const MOCK_PRODUCTS = [
  { _id: '1', name: 'Logitech G Pro X Superlight 2', category: 'Miševi', price: 9990, countInStock: 8, rating: 4.9, numReviews: 124, description: 'Profesionalni gaming miš, 60g, HERO 25K senzor. Dizajniran za esport profesionalce — ultralagan, sa bežičnom LIGHTSPEED tehnologijom i do 95h trajanja baterije.', image: 'https://www.gamecentar.rs/media/catalog/product/cache/5eb27f4fa5c0a81e6507e060bb742f2d/6/1/61460-logitech-g-pro-x-superlight-2-lightspeed-mis.jpg' },
  { _id: '2', name: 'Razer BlackWidow V4 Pro', category: 'Tastature', price: 19990, countInStock: 5, rating: 4.7, numReviews: 89, description: 'Mehanička tastatura sa Razer Green switchevima i RGB osvetljenjem. Bežična, sa do 200h trajanja baterije i multi-device podrškom.', image: 'https://www.gamecentar.rs/media/catalog/product/cache/fd56078e9d935ae1094b0948aee087e5/3/6/36856-tastatura-razer-blackwidow-v4-pro-rgb-cena-prodaja.webp' },
  { _id: '3', name: 'HyperX Cloud Alpha S', category: 'Slušalice', price: 12490, countInStock: 12, rating: 4.8, numReviews: 203, description: 'Gaming slušalice sa 7.1 surround zvukom i memorijskom penom. Dual chamber drajveri za čist bas i detaljan zvuk.', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSN2AnzhBr4Ve6RhYJ2fM1PY8VDjT56VlNGgw&s' },
  { _id: '4', name: 'ASUS ROG Swift PG279QM', category: 'Monitori', price: 74990, countInStock: 3, rating: 4.9, numReviews: 67, description: '27" 1440p 240Hz IPS Gaming Monitor, G-Sync Compatible. ELMB-Sync tehnologija za eliminaciju zamućenja pokreta.', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQNB-frLuicIv8VIX1cH_59GXpoWBDPmG55Ng&s' },
  { _id: '5', name: 'SteelSeries QcK Heavy XXL', category: 'Podloge', price: 4990, countInStock: 20, rating: 4.6, numReviews: 445, description: 'XXL gaming podloga, 900x400mm, debljina 6mm. Mikrotkana površina optimizovana za sve tipove senzora.', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRtv0ihRCrsPEdv4qZBDzrRUEcSvnEf3zmEJw&s' },
  { _id: '6', name: 'Elgato Stream Deck MK.2', category: 'Streaming', price: 16990, countInStock: 6, rating: 4.8, numReviews: 312, description: '15 LCD tastera za kontrolu streama, scene i audio. Plug-and-play sa OBS, Twitch, YouTube i 100+ integracija.', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQyPkUf_jwGXeaEztkx-9u7l_FrtSmebE08ng&s' },
  { _id: '7', name: 'Logitech G502 X Plus', category: 'Miševi', price: 11990, countInStock: 9, rating: 4.7, numReviews: 178, description: 'Wireless gaming miš sa LIGHTFORCE hibridnim switchevima. HERO 25K senzor, ergonomski dizajn, 89h baterije.', image: 'https://www.games.rs/files/images/product/Mis-Logitech-G502-X-Plus-Wireless-Black-cena-prodaja-Srbija-HMI00424-0.jpg.webp' },
  { _id: '8', name: 'Corsair K100 RGB', category: 'Tastature', price: 24990, countInStock: 4, rating: 4.8, numReviews: 156, description: 'Flagship mehanička tastatura sa OPX optičkim switchevima. iCUE kontroler, 4000Hz hyper-polling, per-key RGB.', image: 'https://www.gamecentar.rs/media/catalog/product/cache/fd56078e9d935ae1094b0948aee087e5/3/3/33512-corsair-k100-rgb-6.webp' },
  { _id: '9', name: 'Sony WH-1000XM5', category: 'Slušalice', price: 34990, countInStock: 7, rating: 4.9, numReviews: 892, description: 'Premium bežične slušalice sa najboljim ANC-om na tržištu. 30h baterija, multipoint konekcija, speak-to-chat.', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRms5HcciwO8ITybBVpDvOPEnQWiO1ivKiGJA&s' },
];

const ProductScreen = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [qty, setQty] = useState(1);

  const product = MOCK_PRODUCTS.find(p => p._id === id);

  if (!product) return (
    <div className='text-center py-5'>
      <p className='text-sub'>Proizvod nije pronađen.</p>
      <button className='btn btn-neon border-0 mt-3' onClick={() => navigate('/shop')}>← Nazad u shop</button>
    </div>
  );

  const addToCartHandler = () => {
    dispatch(addToCart({ ...product, qty }));
    toast.success(`${product.name} dodat u korpu!`);
    navigate('/cart');
  };

  return (
    <div style={{ minHeight: '80vh' }} className='py-5'>
      <div style={{ maxWidth: 900, margin: '0 auto' }} className='px-3'>
        <button className='btn btn-outline-secondary btn-sm mb-4' onClick={() => navigate(-1)}>← Nazad</button>
        <Row className='g-4'>
          <Col md={5}>
            <div className='card-dark p-3' style={{ background: '#1a1c22' }}>
              <img src={product.image} alt={product.name}
                style={{ width: '100%', maxHeight: 320, objectFit: 'contain' }}
                onError={e => { e.target.src = `https://placehold.co/400x300/16181c/00ff88?text=${encodeURIComponent(product.name)}`; }}
              />
            </div>
          </Col>
          <Col md={7}>
            <span className='badge mb-2' style={{ background: 'rgba(0,255,136,0.1)', color: 'var(--neon)', border: '1px solid var(--neon-dim)' }}>{product.category}</span>
            <h2 className='fw-bold mb-2'>{product.name}</h2>
            <Rating value={product.rating} text={`(${product.numReviews} recenzija)`} />
            <p className='text-sub mt-3 mb-4' style={{ lineHeight: 1.7 }}>{product.description}</p>

            <div className='card-dark p-4'>
              <div className='d-flex justify-content-between mb-3'>
                <span className='text-sub'>Cena:</span>
                <span className='fw-black fs-4' style={{ color: 'var(--neon)' }}>{product.price.toLocaleString()} RSD</span>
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
                  <Form.Select className='form-control-dark' value={qty} onChange={e => setQty(Number(e.target.value))}>
                    {[...Array(Math.min(product.countInStock, 10)).keys()].map(x => (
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
