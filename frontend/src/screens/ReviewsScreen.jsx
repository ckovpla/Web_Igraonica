import { useState } from 'react';
import { Container, Row, Col, Form, Button } from 'react-bootstrap';
import { useSelector } from 'react-redux';
import { toast } from 'react-toastify';
import { FaStar, FaRegStar } from 'react-icons/fa';
import { useGetReviewsQuery, useCreateReviewMutation } from '../slices/reviewsApiSlice';
import { useGetProductsQuery } from '../slices/productsApiSlice';
import Loader from '../components/Loader';
import Message from '../components/Message';

const IGRAONICE = ['GameZone Novi Sad', 'GameZone Centar', 'GameZone Zemun'];

const Stars = ({ value, onChange }) => (
  <div className='d-flex gap-1 mb-3'>
    {[1,2,3,4,5].map((s) => (
      <span key={s} onClick={() => onChange && onChange(s)} style={{ cursor: onChange ? 'pointer' : 'default', fontSize: '1.4rem' }}>
        {value >= s ? <FaStar color='#ffd700' /> : <FaRegStar color='#555' />}
      </span>
    ))}
  </div>
);

const ReviewsScreen = () => {
  const { userInfo } = useSelector((s) => s.auth);
  const [tab, setTab] = useState('igraonica');
  const [form, setForm] = useState({ target: '', rating: 0, comment: '' });

  const { data: reviews, isLoading, error } = useGetReviewsQuery({});
  const { data: products } = useGetProductsQuery({});
  const [createReview, { isLoading: creating }] = useCreateReviewMutation();

  const filtered = (reviews || []).filter((r) => r.type === tab);
  const avg = filtered.length ? (filtered.reduce((a, r) => a + r.rating, 0) / filtered.length).toFixed(1) : null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.rating) { toast.error('Izaberi ocenu!'); return; }
    if (!form.target) { toast.error('Izaberi stavku!'); return; }
    try {
      await createReview({ type: tab, target: form.target, rating: form.rating, comment: form.comment }).unwrap();
      toast.success('Recenzija objavljena!');
      setForm({ target: '', rating: 0, comment: '' });
    } catch (err) {
      toast.error(err?.data?.message || 'Greška');
    }
  };

  return (
    <div>
      <div style={{ background: 'var(--bg-card)', borderBottom: '1px solid var(--neon-dim)' }}>
        <Container className='py-5'>
          <p className='text-uppercase small fw-bold mb-2' style={{ color: 'var(--neon)', letterSpacing: '0.2em' }}>Iskustva igrača</p>
          <h1 className='fw-bold display-5 mb-2'>⭐ <span style={{ color: 'var(--neon)' }}>Recenzije</span></h1>
          {avg && <p className='text-sub mb-0'>Prosečna ocena: <strong style={{ color: 'var(--neon)' }}>{avg}/5.0</strong> · {filtered.length} recenzija</p>}
        </Container>
      </div>
      <Container className='py-5'>
        <div className='d-flex gap-2 mb-5'>
          {[{ key: 'igraonica', label: '🏢 Igraonice' }, { key: 'proizvod', label: '🛒 Proizvodi' }].map((t) => (
            <button key={t.key} onClick={() => setTab(t.key)}
              style={{ background: tab === t.key ? 'var(--neon)' : 'rgba(255,255,255,0.05)', border: `1px solid ${tab === t.key ? 'var(--neon)' : 'rgba(255,255,255,0.1)'}`, color: tab === t.key ? '#000' : 'var(--text-sub)', padding: '8px 20px', borderRadius: 8, cursor: 'pointer', fontWeight: tab === t.key ? 700 : 400 }}>
              {t.label}
            </button>
          ))}
        </div>

        {userInfo ? (
          <div className='card-dark p-4 mb-5' style={{ border: '1px solid var(--neon-dim)' }}>
            <h5 className='fw-bold mb-3'>✍️ Dodaj recenziju</h5>
            <Form onSubmit={handleSubmit}>
              <Row className='g-3'>
                <Col md={6}>
                  <Form.Label className='small fw-semibold'>{tab === 'igraonica' ? 'Igraonica' : 'Proizvod'}</Form.Label>
                  <Form.Select className='form-control-dark' value={form.target}
                    onChange={(e) => setForm({ ...form, target: e.target.value })} required>
                    <option value=''>-- Izaberi --</option>
                    {tab === 'igraonica'
                      ? IGRAONICE.map((i) => <option key={i}>{i}</option>)
                      : (products || []).map((p) => <option key={p._id} value={p.name}>{p.name}</option>)}
                  </Form.Select>
                </Col>
                <Col md={6}>
                  <Form.Label className='small fw-semibold'>Ocena</Form.Label>
                  <Stars value={form.rating} onChange={(v) => setForm({ ...form, rating: v })} />
                </Col>
                <Col md={12}>
                  <Form.Label className='small fw-semibold'>Komentar</Form.Label>
                  <Form.Control as='textarea' rows={3} className='form-control-dark' placeholder='Podeli iskustvo...'
                    value={form.comment} onChange={(e) => setForm({ ...form, comment: e.target.value })} required />
                </Col>
              </Row>
              <Button type='submit' className='btn-neon border-0 mt-3' disabled={creating}>
                {creating ? 'Slanje...' : 'Objavi recenziju'}
              </Button>
            </Form>
          </div>
        ) : (
          <Message variant='secondary'>Prijavite se da biste ostavili recenziju.</Message>
        )}

        {isLoading ? <Loader /> : error ? (
          <Message variant='danger'>Greška pri učitavanju recenzija.</Message>
        ) : filtered.length === 0 ? (
          <div className='text-center py-5'><div style={{ fontSize: 56 }}>⭐</div><p className='text-sub mt-3'>Nema recenzija. Budite prvi!</p></div>
        ) : (
          <Row className='g-3'>
            {filtered.map((r) => (
              <Col key={r._id} md={6}>
                <div className='card-dark p-4'>
                  <div className='d-flex align-items-center gap-3 mb-2'>
                    <div style={{ width: 40, height: 40, borderRadius: '50%', background: 'linear-gradient(135deg, var(--neon), #00cfff)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, color: '#000', flexShrink: 0 }}>
                      {r.userName?.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <div className='fw-bold'>{r.userName}</div>
                      <div className='text-sub' style={{ fontSize: '0.75rem' }}>{r.target}</div>
                    </div>
                    <div className='ms-auto text-sub' style={{ fontSize: '0.75rem' }}>{new Date(r.createdAt).toLocaleDateString('sr-RS')}</div>
                  </div>
                  <Stars value={r.rating} />
                  <p className='text-sub mb-0' style={{ lineHeight: 1.6 }}>{r.comment}</p>
                </div>
              </Col>
            ))}
          </Row>
        )}
      </Container>
    </div>
  );
};

export default ReviewsScreen;
