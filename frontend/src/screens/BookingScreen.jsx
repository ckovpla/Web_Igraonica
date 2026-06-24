import { useState, useEffect } from 'react';
import { Container, Row, Col, Form, Badge } from 'react-bootstrap';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import { Elements } from '@stripe/react-stripe-js';
import { FaDesktop, FaCrown, FaShieldAlt, FaClock } from 'react-icons/fa';
import { useGetComputersQuery } from '../slices/computersApiSlice';
import { useCreateBookingMutation, useCreatePaymentIntentMutation, useGetMyBookingsQuery, useEndBookingMutation } from '../slices/bookingsApiSlice';
import { stripePromise } from '../stripeConfig';
import StripeCheckoutForm from '../components/StripeCheckoutForm';
import Loader from '../components/Loader';
import Message from '../components/Message';

const PC_META = {
  Premium: { color: '#a78bfa', colorDim: 'rgba(167,139,250,0.15)', icon: <FaCrown />, pricePerHour: 600 },
  Standard: { color: '#60a5fa', colorDim: 'rgba(96,165,250,0.15)', icon: <FaShieldAlt />, pricePerHour: 350 },
};

// Normalizuje tip računara bez obzira na velika/mala slova iz baze.
// Ako tip ne postoji uopšte, vraća Standard kao bezbedan fallback umesto
// da sruši stranicu sa "Cannot read properties of undefined".
const getPcMeta = (type) => {
  if (!type) return PC_META.Standard;
  const normalized = String(type).trim().toLowerCase();
  if (normalized === 'premium') return PC_META.Premium;
  return PC_META.Standard;
};

// Live countdown timer
const Timer = ({ booking, onEnd }) => {
  const startTime = new Date(booking.createdAt).getTime();
  const totalMs = booking.hours * 3600 * 1000;
  const calc = () => Math.max(0, Math.floor((startTime + totalMs - Date.now()) / 1000));
  const [secs, setSecs] = useState(calc);

  useEffect(() => {
    const t = setInterval(() => {
      const remaining = calc();
      setSecs(remaining);
      if (remaining === 0) { clearInterval(t); toast.info('⏰ Sesija istekla!'); }
    }, 1000);
    return () => clearInterval(t);
  }, []);

  const h = String(Math.floor(secs / 3600)).padStart(2, '0');
  const m = String(Math.floor((secs % 3600) / 60)).padStart(2, '0');
  const s = String(secs % 60).padStart(2, '0');
  const pct = (secs / (booking.hours * 3600)) * 100;
  const pc = getPcMeta(booking.computerType);

  return (
    <div className='card-dark p-4 mb-3' style={{ border: `1px solid ${pc.color}44` }}>
      <div className='d-flex justify-content-between align-items-start mb-3'>
        <div>
          <div className='d-flex align-items-center gap-2 mb-1'>
            <span style={{ color: pc.color }}>{pc.icon}</span>
            <h5 className='fw-bold mb-0'>{booking.computerName}</h5>
            <Badge style={{ background: pc.colorDim, color: pc.color }}>{booking.computerType}</Badge>
          </div>
          <p className='text-sub small mb-0'>{booking.hours}h · {Number(booking.totalPrice).toLocaleString()} RSD · {booking.date} {booking.time}h</p>
        </div>
        <button className='btn btn-sm btn-outline-danger' onClick={() => onEnd(booking._id)}>Završi</button>
      </div>
      <div className='text-center mb-3'>
        <div style={{ fontSize: '2.8rem', fontWeight: 900, fontFamily: 'monospace', color: secs < 300 ? '#ff6b6b' : pc.color }}>
          {h}:{m}:{s}
        </div>
        <div className='text-sub small'>preostalo vreme</div>
      </div>
      <div style={{ height: 8, background: 'rgba(255,255,255,0.07)', borderRadius: 4, overflow: 'hidden' }}>
        <div style={{ width: `${pct}%`, height: '100%', background: secs < 300 ? '#ff6b6b' : pc.color, borderRadius: 4, transition: 'width 1s linear' }} />
      </div>
    </div>
  );
};

const BookingScreen = () => {
  const { userInfo } = useSelector((s) => s.auth);
  const [tab, setTab] = useState('book');
  const [step, setStep] = useState(1);
  const [selectedPc, setSelectedPc] = useState(null);
  const [hours, setHours] = useState(1);
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [time, setTime] = useState('12:00');
  const [clientSecret, setClientSecret] = useState(null);
  const [paying, setPaying] = useState(false);

  const { data: computers, isLoading: loadingPcs } = useGetComputersQuery();
  const { data: myBookings, isLoading: loadingBookings } = useGetMyBookingsQuery(undefined, { skip: !userInfo });
  const [createBooking] = useCreateBookingMutation();
  const [createPaymentIntent] = useCreatePaymentIntentMutation();
  const [endBooking] = useEndBookingMutation();

  // Kad korisnik uđe na Step 3 (uplata), tražimo od backenda Payment Intent
  // za TAČNU cenu (backend je računa iz baze, ne veruje frontend iznosu).
  // Hook mora biti pozvan PRE bilo kog ranog return-a (rules-of-hooks).
  useEffect(() => {
    if (step === 3 && selectedPc && !clientSecret) {
      createPaymentIntent({ computerId: selectedPc._id, hours })
        .unwrap()
        .then((res) => setClientSecret(res.clientSecret))
        .catch((err) => {
          toast.error(err?.data?.message || 'Greška pri pripremi plaćanja.');
          setStep(2);
        });
    }
  }, [step, selectedPc, hours]);

  if (!userInfo) return (
    <div className='text-center py-5'>
      <div style={{ fontSize: 64 }}>🔐</div>
      <h3 className='fw-bold mt-3 mb-2'>Prijava potrebna</h3>
      <p className='text-sub mb-4'>Morate biti prijavljeni da biste rezervisali računar.</p>
      <Link to='/login?redirect=/booking' className='btn btn-neon border-0 px-4'>Prijavi se →</Link>
    </div>
  );

  const pc = selectedPc ? getPcMeta(selectedPc.type) : null;
  const total = selectedPc ? hours * getPcMeta(selectedPc.type).pricePerHour : 0;
  const activeBookings = (myBookings || []).filter((b) => b.status === 'aktivna');
  const historyBookings = (myBookings || []).filter((b) => b.status !== 'aktivna');

  // Poziva se TEK nakon što Stripe potvrdi da je kartica uspešno naplaćena
  const handleBookingAfterPayment = async (paymentIntentId) => {
    try {
      await createBooking({
        computerId: selectedPc._id,
        date, time, hours,
        paymentIntentId,
      }).unwrap();
      toast.success(`✅ ${selectedPc.name} rezervisan!`);
      setStep(1); setSelectedPc(null); setHours(1);
      setClientSecret(null);
      setTab('my');
    } catch (err) {
      toast.error(err?.data?.message || 'Plaćanje uspelo, ali rezervacija nije sačuvana. Kontaktiraj podršku.');
    }
    setPaying(false);
  };

  const handleEnd = async (id) => {
    try {
      await endBooking(id).unwrap();
      toast.success('Sesija završena!');
    } catch (err) {
      toast.error(err?.data?.message || 'Greška');
    }
  };

  return (
    <div>
      <div style={{ background: 'var(--bg-card)', borderBottom: '1px solid var(--neon-dim)' }}>
        <Container className='py-5'>
          <p className='text-uppercase small fw-bold mb-2' style={{ color: 'var(--neon)', letterSpacing: '0.2em' }}>Online rezervacija</p>
          <h1 className='fw-bold display-5 mb-2'>Rezerviši <span style={{ color: 'var(--neon)' }}>računar</span></h1>
          <p className='text-sub mb-0'>Odaberi PC, termin i plati online.</p>
        </Container>
      </div>

      <Container className='py-5'>
        <div className='d-flex gap-2 mb-5'>
          {[
            { key: 'book', label: 'Nova rezervacija', icon: <FaDesktop /> },
            { key: 'my', label: `Moje sesije${activeBookings.length ? ` (${activeBookings.length})` : ''}`, icon: <FaClock /> },
            { key: 'history', label: 'Istorija', icon: '🕐' },
          ].map((t) => (
            <button key={t.key} onClick={() => setTab(t.key)}
              style={{ background: tab === t.key ? 'var(--neon)' : 'rgba(255,255,255,0.05)', border: `1px solid ${tab === t.key ? 'var(--neon)' : 'rgba(255,255,255,0.1)'}`, color: tab === t.key ? '#000' : 'var(--text-sub)', padding: '8px 18px', borderRadius: 8, cursor: 'pointer', fontWeight: tab === t.key ? 700 : 400, display: 'flex', alignItems: 'center', gap: 6 }}>
              {t.icon} {t.label}
            </button>
          ))}
        </div>

        {/* BOOK TAB */}
        {tab === 'book' && (
          <div>
            {/* Step indicator */}
            <div className='d-flex align-items-center gap-2 mb-5'>
              {['Odaberi PC', 'Termin', 'Uplata'].map((s, i) => (
                <div key={s} className='d-flex align-items-center gap-2'>
                  <div style={{ width: 28, height: 28, borderRadius: '50%', background: step > i + 1 ? 'var(--neon)' : step === i + 1 ? 'var(--neon)' : 'rgba(255,255,255,0.1)', color: step >= i + 1 ? '#000' : 'var(--text-sub)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.8rem', fontWeight: 700 }}>
                    {step > i + 1 ? '✓' : i + 1}
                  </div>
                  <span className='small' style={{ color: step === i + 1 ? 'var(--neon)' : 'var(--text-sub)' }}>{s}</span>
                  {i < 2 && <div style={{ width: 30, height: 1, background: 'rgba(255,255,255,0.1)' }} />}
                </div>
              ))}
            </div>

            {/* Step 1 - PC selection */}
            {step === 1 && (
              <>
                <h5 className='fw-bold mb-3'>Odaberi računar</h5>
                {loadingPcs ? <Loader /> : (
                  <Row className='g-3 mb-4'>
                    {(computers || []).map((c) => {
                      const meta = getPcMeta(c.type);
                      const free = c.status === 'slobodan';
                      const selected = selectedPc?._id === c._id;
                      return (
                        <Col key={c._id} xs={6} md={4} lg={3}>
                          <div onClick={() => free && setSelectedPc(c)}
                            style={{ background: selected ? meta.colorDim : 'rgba(255,255,255,0.03)', border: `1px solid ${selected ? meta.color : free ? 'rgba(255,255,255,0.08)' : 'rgba(255,50,50,0.2)'}`, borderRadius: 12, padding: 16, cursor: free ? 'pointer' : 'not-allowed', opacity: free ? 1 : 0.5, textAlign: 'center', transition: 'all 0.2s' }}>
                            <div style={{ color: meta.color, fontSize: '1.5rem', marginBottom: 6 }}>{meta.icon}</div>
                            <div className='fw-bold'>{c.name}</div>
                            <div className='small' style={{ color: meta.color }}>{c.type}</div>
                            <div className='mt-2'><Badge bg={free ? 'success' : 'danger'} style={{ fontSize: '0.65rem' }}>{free ? '🟢 Slobodan' : '🔴 Zauzet'}</Badge></div>
                            <div className='mt-1 text-sub small'>{meta.pricePerHour} RSD/h</div>
                          </div>
                        </Col>
                      );
                    })}
                  </Row>
                )}
                <button className='btn btn-neon border-0 px-4' disabled={!selectedPc} onClick={() => setStep(2)}>Nastavi →</button>
              </>
            )}

            {/* Step 2 - Termin */}
            {step === 2 && (
              <>
                <h5 className='fw-bold mb-3'>Odaberi termin</h5>
                <Row className='g-3 mb-4'>
                  <Col md={4}>
                    <Form.Label className='small fw-semibold'>Datum</Form.Label>
                    <Form.Control type='date' className='form-control-dark' value={date} min={new Date().toISOString().split('T')[0]} onChange={(e) => setDate(e.target.value)} />
                  </Col>
                  <Col md={4}>
                    <Form.Label className='small fw-semibold'>Vreme</Form.Label>
                    <Form.Control type='time' className='form-control-dark' value={time} onChange={(e) => setTime(e.target.value)} />
                  </Col>
                  <Col md={4}>
                    <Form.Label className='small fw-semibold'>Trajanje</Form.Label>
                    <Form.Select className='form-control-dark' value={hours} onChange={(e) => setHours(Number(e.target.value))}>
                      {[1,2,3,4,5,6,8,10,12].map((h) => <option key={h} value={h}>{h}h</option>)}
                    </Form.Select>
                  </Col>
                </Row>
                <div className='card-dark p-4 mb-4' style={{ border: `1px solid ${pc.color}33` }}>
                  {[['Računar', `${selectedPc.name} · ${selectedPc.type}`], ['Datum', `${date} u ${time}h`], ['Trajanje', `${hours}h`], ['Cena/sat', `${pc.pricePerHour.toLocaleString()} RSD`]].map(([k, v]) => (
                    <div key={k} className='d-flex justify-content-between mb-2'><span className='text-sub'>{k}:</span><span style={{ color: pc.color }}>{v}</span></div>
                  ))}
                  <hr style={{ borderColor: 'rgba(255,255,255,0.08)' }} />
                  <div className='d-flex justify-content-between'><span className='fw-bold'>Ukupno:</span><span className='fw-black fs-5' style={{ color: pc.color }}>{total.toLocaleString()} RSD</span></div>
                </div>
                <div className='d-flex gap-2'>
                  <button className='btn btn-outline-secondary px-4' onClick={() => setStep(1)}>← Nazad</button>
                  <button className='btn btn-neon border-0 px-4' onClick={() => setStep(3)}>Nastavi na uplatu →</button>
                </div>
              </>
            )}

            {/* Step 3 - Uplata (Stripe) */}
            {step === 3 && (
              <Row className='g-4'>
                <Col md={7}>
                  {clientSecret ? (
                    <Elements stripe={stripePromise} options={{ clientSecret }}>
                      <StripeCheckoutForm
                        total={total}
                        clientSecret={clientSecret}
                        onSuccess={handleBookingAfterPayment}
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
                <Col md={5}>
                  <div className='card-dark p-4' style={{ border: `1px solid ${pc.color}33` }}>
                    <h6 className='fw-bold mb-3'>Pregled</h6>
                    <div className='d-flex justify-content-between mb-2'><span className='text-sub small'>{selectedPc.name}</span><span style={{ color: pc.color }}>{pc.pricePerHour} RSD/h</span></div>
                    <div className='d-flex justify-content-between mb-2'><span className='text-sub small'>Trajanje</span><span>{hours}h</span></div>
                    <hr style={{ borderColor: 'rgba(255,255,255,0.08)' }} />
                    <div className='d-flex justify-content-between'><span className='fw-bold'>Ukupno</span><span className='fw-black' style={{ color: pc.color }}>{total.toLocaleString()} RSD</span></div>
                    <div className='mt-3 p-2 text-center' style={{ background: 'rgba(0,255,136,0.05)', borderRadius: 8, fontSize: '0.75rem', color: 'var(--text-sub)' }}>🔒 Stripe sigurno plaćanje</div>
                  </div>
                  <button className='btn btn-outline-secondary w-100 mt-3' onClick={() => { setStep(2); setClientSecret(null); }}>← Nazad</button>
                </Col>
              </Row>
            )}
          </div>
        )}

        {/* MY SESSIONS TAB */}
        {tab === 'my' && (
          loadingBookings ? <Loader /> : activeBookings.length === 0 ? (
            <div className='text-center py-5'>
              <div style={{ fontSize: 56 }}>⏰</div>
              <p className='text-sub mt-3'>Nemaš aktivnih rezervacija.</p>
              <button className='btn btn-neon border-0 mt-2' onClick={() => setTab('book')}>Rezerviši računar →</button>
            </div>
          ) : (
            activeBookings.map((b) => <Timer key={b._id} booking={b} onEnd={handleEnd} />)
          )
        )}

        {/* HISTORY TAB */}
        {tab === 'history' && (
          loadingBookings ? <Loader /> : historyBookings.length === 0 ? (
            <div className='text-center py-5'><div style={{ fontSize: 56 }}>🕐</div><p className='text-sub mt-3'>Nema istorije rezervacija.</p></div>
          ) : (
            <div className='card-dark p-0' style={{ overflow: 'hidden' }}>
              <table className='table mb-0' style={{ color: 'var(--text)' }}>
                <thead style={{ background: 'rgba(255,255,255,0.04)' }}>
                  <tr>
                    <th className='px-4 py-3 text-sub'>Računar</th>
                    <th className='px-4 py-3 text-sub'>Datum</th>
                    <th className='px-4 py-3 text-sub'>Trajanje</th>
                    <th className='px-4 py-3 text-sub'>Cena</th>
                    <th className='px-4 py-3 text-sub'>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {historyBookings.map((b) => (
                    <tr key={b._id} style={{ borderColor: 'rgba(255,255,255,0.05)' }}>
                      <td className='px-4 py-3'>{b.computerName} <span className='text-sub small'>({b.computerType})</span></td>
                      <td className='px-4 py-3 text-sub'>{b.date} {b.time}h</td>
                      <td className='px-4 py-3'>{b.hours}h</td>
                      <td className='px-4 py-3' style={{ color: 'var(--neon)', fontWeight: 700 }}>{Number(b.totalPrice).toLocaleString()} RSD</td>
                      <td className='px-4 py-3'><Badge bg={b.status === 'završena' ? 'secondary' : 'danger'}>{b.status}</Badge></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )
        )}
      </Container>
    </div>
  );
};

export default BookingScreen;
