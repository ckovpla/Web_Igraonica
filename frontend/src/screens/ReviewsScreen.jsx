import { useState } from 'react';
import { Container, Button, Form, Row, Col } from 'react-bootstrap';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';

const MOCK_IGRAONICE = [
  { _id: 'r1', username: 'ProGamer99', rating: 5, text: 'Fantastična oprema, brzina interneta odlična. Dolazim svake nedelje!', createdAt: '2024-11-15', igraonica: 'GameZone Novi Sad' },
  { _id: 'r2', username: 'NinjaStreamer', rating: 4, text: 'Odlično mesto za igranje. Jedina mana je parking. Inače vrhunski servis.', createdAt: '2024-11-10', igraonica: 'GameZone Novi Sad' },
  { _id: 'r3', username: 'CasualPlayer', rating: 5, text: 'Veoma ljubazno osoblje i čiste prostorije. Preporučujem svima!', createdAt: '2024-11-05', igraonica: 'Arena BGD' },
];
const MOCK_PROIZVODI = [
  { _id: 'p1', username: 'ESportsKing', rating: 5, text: 'Logitech G Pro X Superlight je neverovatno lagan. Senzor je precizan.', createdAt: '2024-11-12', proizvod: 'Logitech G Pro X Superlight' },
  { _id: 'p2', username: 'StreamerPro', rating: 4, text: 'SteelSeries Apex Pro je odlična tastatura, switch-evi su posebni.', createdAt: '2024-11-08', proizvod: 'SteelSeries Apex Pro TKL' },
  { _id: 'p3', username: 'NightOwl', rating: 5, text: 'HyperX Cloud Alpha je udobna i zvuk je odličan za tu cenu!', createdAt: '2024-10-30', proizvod: 'HyperX Cloud Alpha' },
];
const IGRAONICE_OPCIJE = ['GameZone Novi Sad', 'Arena BGD', 'Pixel Centar', 'CyberCafe NS'];
const PROIZVODI_OPCIJE = ['Logitech G Pro X Superlight', 'SteelSeries Apex Pro TKL', 'HyperX Cloud Alpha', 'BenQ ZOWIE XL2546K', 'Drugi proizvod'];

const StarRating = ({ value, onChange }) => (
  <div className='d-flex gap-1'>
    {[1,2,3,4,5].map((s) => (
      <span key={s} style={{ fontSize: 26, cursor: onChange ? 'pointer' : 'default', color: s <= value ? '#ffd700' : 'var(--neon-dim)', transition: 'color 0.15s' }}
        onClick={() => onChange && onChange(s)}>★</span>
    ))}
  </div>
);

const ReviewCard = ({ r, type }) => (
  <div className='card-dark'>
    <div className='d-flex justify-content-between align-items-start mb-2'>
      <div className='d-flex align-items-center gap-3'>
        <div className='d-flex align-items-center justify-content-center rounded-circle fw-bold'
          style={{ width: 42, height: 42, background: 'rgba(0,255,136,0.1)', border: '1px solid var(--neon)', color: 'var(--neon)', fontSize: 15, flexShrink: 0 }}>
          {r.username[0].toUpperCase()}
        </div>
        <div>
          <p className='fw-semibold mb-0'>{r.username}</p>
          <StarRating value={r.rating} />
        </div>
      </div>
      <span className='text-sub' style={{ fontSize: '0.75rem' }}>{r.createdAt}</span>
    </div>
    <div className='mb-2'>
      <span className='badge' style={{ background: 'rgba(0,255,136,0.1)', color: 'var(--neon)', fontSize: '0.7rem' }}>
        {type === 'igraonica' ? `🏢 ${r.igraonica}` : `🛒 ${r.proizvod}`}
      </span>
    </div>
    <p className='text-sub small mb-0'>{r.text}</p>
  </div>
);

const ReviewsScreen = () => {
  const { userInfo } = useSelector((s) => s.auth);
  const [activeTab, setActiveTab] = useState('igraonice');
  const [igraonice, setIgraonice] = useState(MOCK_IGRAONICE);
  const [proizvodi, setProizvodi] = useState(MOCK_PROIZVODI);
  const [formI, setFormI] = useState({ rating: 5, text: '', igraonica: IGRAONICE_OPCIJE[0] });
  const [formP, setFormP] = useState({ rating: 5, text: '', proizvod: PROIZVODI_OPCIJE[0] });
  const [msg, setMsg] = useState('');

  const reviews = activeTab === 'igraonice' ? igraonice : proizvodi;
  const avg = reviews.length ? reviews.reduce((s, r) => s + r.rating, 0) / reviews.length : 0;
  const showMsg = (t) => { setMsg(t); setTimeout(() => setMsg(''), 3000); };

  const handleSubmitIgraonica = (e) => {
    e.preventDefault();
    setIgraonice(prev => [{ _id: Date.now().toString(), username: userInfo.name, ...formI, createdAt: new Date().toISOString().split('T')[0] }, ...prev]);
    setFormI({ rating: 5, text: '', igraonica: IGRAONICE_OPCIJE[0] });
    showMsg('✓ Recenzija igraonice uspešno dodata!');
  };
  const handleSubmitProizvod = (e) => {
    e.preventDefault();
    setProizvodi(prev => [{ _id: Date.now().toString(), username: userInfo.name, ...formP, createdAt: new Date().toISOString().split('T')[0] }, ...prev]);
    setFormP({ rating: 5, text: '', proizvod: PROIZVODI_OPCIJE[0] });
    showMsg('✓ Recenzija proizvoda uspešno dodata!');
  };

  return (
    <Container className='py-5' style={{ maxWidth: 820 }}>
      <div className='mb-5'>
        <p className='text-uppercase small fw-bold mb-1' style={{ color: 'var(--neon)', letterSpacing: '0.2em' }}>Iskustva igrača</p>
        <h1 className='fw-bold display-5'>Recenzije <span style={{ color: 'var(--neon)' }}>korisnika</span></h1>
      </div>

      <div className='d-flex gap-2 mb-5'>
        {['igraonice', 'proizvodi'].map((tab) => (
          <Button key={tab} className={activeTab === tab ? 'btn-neon border-0' : ''} variant={activeTab === tab ? undefined : 'outline-secondary'}
            onClick={() => setActiveTab(tab)}>
            {tab === 'igraonice' ? '🏢 Igraonice' : '🛒 Proizvodi'}
          </Button>
        ))}
      </div>

      <div className='card-dark mb-5 text-center'>
        <div style={{ fontSize: 56, fontWeight: 900, color: 'var(--neon)' }}>{avg.toFixed(1)}</div>
        <StarRating value={Math.round(avg)} />
        <p className='text-sub small mt-2'>{reviews.length} recenzija — {activeTab}</p>
      </div>

      {msg && <div className='alert py-2 small mb-4' style={{ background: 'rgba(0,255,136,0.1)', border: '1px solid var(--neon-dim)', color: 'var(--neon)' }}>{msg}</div>}

      {activeTab === 'igraonice' && (
        <>
          {userInfo ? (
            <div className='card-dark mb-5'>
              <h5 className='fw-bold mb-3'>Oceni igraonicu</h5>
              <Form onSubmit={handleSubmitIgraonica}>
                <Form.Group className='mb-3'>
                  <Form.Label className='small fw-semibold'>Igraonica</Form.Label>
                  <Form.Select className='form-control-dark' value={formI.igraonica} onChange={e => setFormI({ ...formI, igraonica: e.target.value })}>
                    {IGRAONICE_OPCIJE.map(o => <option key={o}>{o}</option>)}
                  </Form.Select>
                </Form.Group>
                <Form.Group className='mb-3'>
                  <Form.Label className='small fw-semibold'>Ocena</Form.Label>
                  <StarRating value={formI.rating} onChange={v => setFormI({ ...formI, rating: v })} />
                </Form.Group>
                <Form.Group className='mb-3'>
                  <Form.Label className='small fw-semibold'>Komentar</Form.Label>
                  <Form.Control as='textarea' rows={3} className='form-control-dark' placeholder='Podeli iskustvo...' value={formI.text} onChange={e => setFormI({ ...formI, text: e.target.value })} required />
                </Form.Group>
                <Button type='submit' className='btn-neon border-0'>Objavi recenziju</Button>
              </Form>
            </div>
          ) : (
            <div className='card-dark mb-5 text-center py-4'>
              <p className='text-sub mb-2'>Prijavite se da biste ostavili recenziju.</p>
              <Link to='/login' className='btn btn-sm btn-neon border-0'>Prijavi se</Link>
            </div>
          )}
          <div className='d-flex flex-column gap-3'>{igraonice.map(r => <ReviewCard key={r._id} r={r} type='igraonica' />)}</div>
        </>
      )}

      {activeTab === 'proizvodi' && (
        <>
          {userInfo ? (
            <div className='card-dark mb-5'>
              <h5 className='fw-bold mb-3'>Oceni proizvod</h5>
              <Form onSubmit={handleSubmitProizvod}>
                <Form.Group className='mb-3'>
                  <Form.Label className='small fw-semibold'>Proizvod</Form.Label>
                  <Form.Select className='form-control-dark' value={formP.proizvod} onChange={e => setFormP({ ...formP, proizvod: e.target.value })}>
                    {PROIZVODI_OPCIJE.map(o => <option key={o}>{o}</option>)}
                  </Form.Select>
                </Form.Group>
                <Form.Group className='mb-3'>
                  <Form.Label className='small fw-semibold'>Ocena</Form.Label>
                  <StarRating value={formP.rating} onChange={v => setFormP({ ...formP, rating: v })} />
                </Form.Group>
                <Form.Group className='mb-3'>
                  <Form.Label className='small fw-semibold'>Komentar</Form.Label>
                  <Form.Control as='textarea' rows={3} className='form-control-dark' placeholder='Kako ti se sviđa ovaj proizvod?' value={formP.text} onChange={e => setFormP({ ...formP, text: e.target.value })} required />
                </Form.Group>
                <Button type='submit' className='btn-neon border-0'>Objavi recenziju</Button>
              </Form>
            </div>
          ) : (
            <div className='card-dark mb-5 text-center py-4'>
              <p className='text-sub mb-2'>Prijavite se da biste ostavili recenziju.</p>
              <Link to='/login' className='btn btn-sm btn-neon border-0'>Prijavi se</Link>
            </div>
          )}
          <div className='d-flex flex-column gap-3'>{proizvodi.map(r => <ReviewCard key={r._id} r={r} type='proizvod' />)}</div>
        </>
      )}
    </Container>
  );
};

export default ReviewsScreen;
