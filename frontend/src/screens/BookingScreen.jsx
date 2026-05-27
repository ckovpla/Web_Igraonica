import { useState, useEffect } from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { useSelector } from 'react-redux';
import { FaDesktop, FaCrown, FaClock, FaCheckCircle, FaTimesCircle, FaWrench, FaCreditCard, FaHistory, FaCoins } from 'react-icons/fa';

const COMPUTERS = [
  { id: 1, name: 'PC-01', type: 'premium', status: 'free' },
  { id: 2, name: 'PC-02', type: 'premium', status: 'busy', remaining: 42 },
  { id: 3, name: 'PC-03', type: 'premium', status: 'free' },
  { id: 4, name: 'PC-04', type: 'premium', status: 'service' },
  { id: 5, name: 'PC-05', type: 'premium', status: 'free' },
  { id: 6, name: 'PC-06', type: 'premium', status: 'busy', remaining: 15 },
  { id: 7, name: 'PC-07', type: 'standard', status: 'free' },
  { id: 8, name: 'PC-08', type: 'standard', status: 'free' },
  { id: 9, name: 'PC-09', type: 'standard', status: 'busy', remaining: 58 },
  { id: 10, name: 'PC-10', type: 'standard', status: 'free' },
  { id: 11, name: 'PC-11', type: 'standard', status: 'free' },
  { id: 12, name: 'PC-12', type: 'standard', status: 'service' },
];

const PRICES = {
  premium: { 1: 300, 2: 550, 3: 780, 5: 1200 },
  standard: { 1: 180, 2: 330, 3: 470, 5: 720 },
};

const STATUS_CONFIG = {
  free: { label: 'Slobodan', color: '#22c55e', icon: <FaCheckCircle /> },
  busy: { label: 'Zauzet', color: '#ef4444', icon: <FaTimesCircle /> },
  service: { label: 'Servis', color: '#f59e0b', icon: <FaWrench /> },
};

const DURATION_OPTIONS = [1, 2, 3, 5];

const MOCK_HISTORY = [
  { id: 1, pc: 'PC-01', type: 'premium', hours: 2, paid: 550, date: '26.05.2026', time: '14:30' },
  { id: 2, pc: 'PC-08', type: 'standard', hours: 1, paid: 180, date: '24.05.2026', time: '18:00' },
  { id: 3, pc: 'PC-03', type: 'premium', hours: 3, paid: 780, date: '20.05.2026', time: '16:15' },
];

export default function BookingScreen() {
  const { userInfo } = useSelector((state) => state.auth);
  const [computers, setComputers] = useState(COMPUTERS);
  const [selected, setSelected] = useState(null);
  const [duration, setDuration] = useState(1);
  const [step, setStep] = useState('select'); // select | confirm | payment | success
  const [activeTab, setActiveTab] = useState('book'); // book | myTime | history
  const [payMethod, setPayMethod] = useState('card');
  const [cardNum, setCardNum] = useState('');
  const [myActiveBooking, setMyActiveBooking] = useState(null);
  const [history, setHistory] = useState(MOCK_HISTORY);
  const [countdown, setCountdown] = useState(null);
  const [filterType, setFilterType] = useState('all');

  // Countdown timer za aktivnu rezervaciju
  useEffect(() => {
    if (!myActiveBooking) return;
    const interval = setInterval(() => {
      setMyActiveBooking(prev => {
        if (!prev) return null;
        const remaining = prev.remaining - 1;
        if (remaining <= 0) {
          clearInterval(interval);
          return null;
        }
        return { ...prev, remaining };
      });
    }, 60000); // svakih minut
    return () => clearInterval(interval);
  }, [myActiveBooking]);

  const getPrice = () => {
    if (!selected) return 0;
    return PRICES[selected.type][duration];
  };

  const handleSelect = (pc) => {
    if (pc.status !== 'free') return;
    setSelected(pc);
    setStep('confirm');
  };

  const handlePayment = () => {
    // Simulacija plaćanja
    const newBooking = {
      pc: selected.name,
      type: selected.type,
      hours: duration,
      paid: getPrice(),
      remaining: duration * 60, // minuta
      date: new Date().toLocaleDateString('sr-RS'),
      time: new Date().toLocaleTimeString('sr-RS', { hour: '2-digit', minute: '2-digit' }),
    };

    setComputers(prev =>
      prev.map(c => c.id === selected.id ? { ...c, status: 'busy', remaining: duration * 60 } : c)
    );
    setMyActiveBooking(newBooking);
    setHistory(prev => [{ id: Date.now(), ...newBooking }, ...prev]);
    setStep('success');
    setActiveTab('myTime');
  };

  const filteredComputers = computers.filter(c =>
    filterType === 'all' ? true : c.type === filterType
  );

  const freeCount = computers.filter(c => c.status === 'free').length;
  const busyCount = computers.filter(c => c.status === 'busy').length;

  const formatTime = (minutes) => {
    const h = Math.floor(minutes / 60);
    const m = minutes % 60;
    return h > 0 ? `${h}h ${m}min` : `${m}min`;
  };

  const progressPercent = myActiveBooking
    ? ((myActiveBooking.hours * 60 - myActiveBooking.remaining) / (myActiveBooking.hours * 60)) * 100
    : 0;

  return (
    <div className="booking-screen">
      <Container>
        {/* Header */}
        <div className="booking-header">
          <h1 className="booking-title">
            <FaClock className="me-2" style={{ color: 'var(--neon-cyan)' }} />
            Rezervacija Računara
          </h1>
          <p className="booking-subtitle">Rezerviši, uplati i igraj — sve online</p>

          {/* Stats */}
          <div className="booking-stats">
            <div className="stat-pill free"><FaCheckCircle /> {freeCount} Slobodnih</div>
            <div className="stat-pill busy"><FaTimesCircle /> {busyCount} Zauzetih</div>
            <div className="stat-pill service"><FaWrench /> {computers.filter(c => c.status === 'service').length} Servis</div>
          </div>
        </div>

        {/* Tabs */}
        <div className="booking-tabs">
          <button className={`btab ${activeTab === 'book' ? 'active' : ''}`} onClick={() => { setActiveTab('book'); setStep('select'); setSelected(null); }}>
            <FaDesktop /> Rezerviši
          </button>
          <button className={`btab ${activeTab === 'myTime' ? 'active' : ''}`} onClick={() => setActiveTab('myTime')}>
            <FaClock /> Moje Vreme
            {myActiveBooking && <span className="btab-badge">●</span>}
          </button>
          <button className={`btab ${activeTab === 'history' ? 'active' : ''}`} onClick={() => setActiveTab('history')}>
            <FaHistory /> Istorija
          </button>
        </div>

        {/* ─── TAB: REZERVIŠI ─── */}
        {activeTab === 'book' && (
          <>
            {step === 'select' && (
              <div className="booking-select">
                {/* Filter */}
                <div className="pc-filter">
                  {['all', 'premium', 'standard'].map(t => (
                    <button key={t} className={`filter-btn ${filterType === t ? 'active' : ''}`} onClick={() => setFilterType(t)}>
                      {t === 'all' ? 'Svi' : t === 'premium' ? '💎 Premium' : '🖥️ Standard'}
                    </button>
                  ))}
                </div>

                {/* Cenovnik */}
                <div className="price-cards">
                  <div className="price-card premium-price">
                    <FaCrown style={{ color: '#a78bfa' }} /> <strong>Premium</strong>
                    <div className="price-list">
                      {Object.entries(PRICES.premium).map(([h, p]) => (
                        <span key={h}>{h}h = {p} RSD</span>
                      ))}
                    </div>
                  </div>
                  <div className="price-card standard-price">
                    <FaDesktop style={{ color: '#38bdf8' }} /> <strong>Standard</strong>
                    <div className="price-list">
                      {Object.entries(PRICES.standard).map(([h, p]) => (
                        <span key={h}>{h}h = {p} RSD</span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Grid računara */}
                <div className="pc-grid">
                  {filteredComputers.map(pc => (
                    <div
                      key={pc.id}
                      className={`pc-card ${pc.status} ${pc.type}`}
                      onClick={() => handleSelect(pc)}
                    >
                      <div className="pc-icon">
                        {pc.type === 'premium' ? <FaCrown /> : <FaDesktop />}
                      </div>
                      <div className="pc-name">{pc.name}</div>
                      <div className="pc-type-badge">{pc.type === 'premium' ? '💎' : '🖥️'}</div>
                      <div className={`pc-status-dot ${pc.status}`}></div>
                      <div className="pc-status-label" style={{ color: STATUS_CONFIG[pc.status].color }}>
                        {STATUS_CONFIG[pc.status].label}
                      </div>
                      {pc.status === 'busy' && pc.remaining && (
                        <div className="pc-remaining">⏱ {formatTime(pc.remaining)}</div>
                      )}
                    </div>
                  ))}
                </div>
                <p className="pc-hint">Klikni na slobodan računar da rezervišeš</p>
              </div>
            )}

            {step === 'confirm' && selected && (
              <div className="booking-confirm">
                <div className="confirm-card">
                  <h3>Potvrdi Rezervaciju</h3>
                  <div className="confirm-pc">
                    {selected.type === 'premium' ? <FaCrown style={{ color: '#a78bfa', fontSize: '2rem' }} /> : <FaDesktop style={{ color: '#38bdf8', fontSize: '2rem' }} />}
                    <div>
                      <div className="confirm-pc-name">{selected.name}</div>
                      <div className="confirm-pc-type">{selected.type === 'premium' ? '💎 Premium' : '🖥️ Standard'}</div>
                    </div>
                  </div>

                  <div className="duration-select">
                    <label>Trajanje:</label>
                    <div className="duration-btns">
                      {DURATION_OPTIONS.map(h => (
                        <button key={h} className={`dur-btn ${duration === h ? 'active' : ''}`} onClick={() => setDuration(h)}>
                          {h}h
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="confirm-summary">
                    <div className="summary-row"><span>Računar</span><span>{selected.name} ({selected.type})</span></div>
                    <div className="summary-row"><span>Trajanje</span><span>{duration} sat{duration > 1 ? (duration >= 5 ? 'i' : 'a') : ''}</span></div>
                    <div className="summary-row total"><span>Ukupno</span><span className="total-price">{getPrice()} RSD</span></div>
                  </div>

                  <div className="confirm-btns">
                    <button className="btn-cancel" onClick={() => { setStep('select'); setSelected(null); }}>Otkaži</button>
                    <button className="btn-pay" onClick={() => setStep('payment')}>
                      <FaCreditCard /> Nastavi na plaćanje
                    </button>
                  </div>
                </div>
              </div>
            )}

            {step === 'payment' && (
              <div className="booking-payment">
                <div className="payment-card">
                  <h3><FaCreditCard className="me-2" />Plaćanje</h3>
                  <div className="pay-amount">{getPrice()} RSD</div>

                  <div className="pay-methods">
                    <button className={`pay-method ${payMethod === 'card' ? 'active' : ''}`} onClick={() => setPayMethod('card')}>
                      💳 Kartica
                    </button>
                    <button className={`pay-method ${payMethod === 'cash' ? 'active' : ''}`} onClick={() => setPayMethod('cash')}>
                      💵 Gotovina na licu mesta
                    </button>
                    <button className={`pay-method ${payMethod === 'crypto' ? 'active' : ''}`} onClick={() => setPayMethod('crypto')}>
                      ₿ Kripto
                    </button>
                  </div>

                  {payMethod === 'card' && (
                    <div className="card-form">
                      <input
                        className="pay-input"
                        placeholder="Broj kartice (1234 5678 9012 3456)"
                        value={cardNum}
                        onChange={e => setCardNum(e.target.value.replace(/\D/g, '').slice(0, 16).replace(/(.{4})/g, '$1 ').trim())}
                        maxLength={19}
                      />
                      <div style={{ display: 'flex', gap: '12px' }}>
                        <input className="pay-input" placeholder="MM/GG" style={{ flex: 1 }} />
                        <input className="pay-input" placeholder="CVV" style={{ flex: 1 }} />
                      </div>
                      <input className="pay-input" placeholder="Ime vlasnika" />
                    </div>
                  )}

                  {payMethod === 'cash' && (
                    <div className="cash-info">
                      <FaCoins style={{ fontSize: '2rem', color: '#f59e0b', marginBottom: '8px' }} />
                      <p>Uplati <strong>{getPrice()} RSD</strong> na kasi kada dođeš u igraonicu.<br />Rezervacija je aktiva narednih <strong>30 minuta</strong>.</p>
                    </div>
                  )}

                  {payMethod === 'crypto' && (
                    <div className="cash-info">
                      <div style={{ fontSize: '2rem', marginBottom: '8px' }}>₿</div>
                      <p>BTC adresa: <code style={{ color: 'var(--neon-cyan)', fontSize: '0.75rem' }}>bc1q...gamezone</code><br />ETH: <code style={{ color: '#a78bfa', fontSize: '0.75rem' }}>0x742d...GameZone</code></p>
                    </div>
                  )}

                  <div className="confirm-btns">
                    <button className="btn-cancel" onClick={() => setStep('confirm')}>Nazad</button>
                    <button className="btn-pay" onClick={handlePayment}>
                      ✅ Potvrdi i Rezerviši
                    </button>
                  </div>
                </div>
              </div>
            )}

            {step === 'success' && (
              <div className="booking-success">
                <div className="success-icon">🎮</div>
                <h2>Rezervacija Uspešna!</h2>
                <p>Računar <strong>{myActiveBooking?.pc}</strong> je rezervisan na <strong>{myActiveBooking?.hours} sat{myActiveBooking?.hours > 1 ? 'a' : ''}</strong>.</p>
                <p style={{ color: '#b0b8d0' }}>Prati preostalo vreme u tabu <strong>Moje Vreme</strong>.</p>
                <button className="btn-pay" onClick={() => { setStep('select'); setSelected(null); }}>
                  Nova Rezervacija
                </button>
              </div>
            )}
          </>
        )}

        {/* ─── TAB: MOJE VREME ─── */}
        {activeTab === 'myTime' && (
          <div className="my-time">
            {myActiveBooking ? (
              <div className="active-booking-card">
                <div className="ab-header">
                  <span className="ab-live">● AKTIVNO</span>
                  <span style={{ color: '#b0b8d0' }}>{myActiveBooking.date} u {myActiveBooking.time}</span>
                </div>
                <div className="ab-pc">
                  {myActiveBooking.type === 'premium' ? <FaCrown style={{ color: '#a78bfa', fontSize: '2.5rem' }} /> : <FaDesktop style={{ color: '#38bdf8', fontSize: '2.5rem' }} />}
                  <div>
                    <div style={{ fontSize: '1.8rem', fontWeight: 700, color: '#fff' }}>{myActiveBooking.pc}</div>
                    <div style={{ color: '#8899cc' }}>{myActiveBooking.type === 'premium' ? '💎 Premium' : '🖥️ Standard'}</div>
                  </div>
                </div>

                <div className="ab-time-display">
                  <div className="ab-remaining">{formatTime(myActiveBooking.remaining)}</div>
                  <div style={{ color: '#8899cc', fontSize: '0.9rem' }}>preostalo</div>
                </div>

                <div className="ab-progress-bar">
                  <div className="ab-progress-fill" style={{ width: `${progressPercent}%` }}></div>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', color: '#8899cc', fontSize: '0.8rem', marginTop: '6px' }}>
                  <span>Iskorišćeno: {formatTime(myActiveBooking.hours * 60 - myActiveBooking.remaining)}</span>
                  <span>Ukupno: {myActiveBooking.hours}h</span>
                </div>

                <div className="ab-extend">
                  <button className="btn-extend" onClick={() => {
                    setMyActiveBooking(prev => ({ ...prev, remaining: prev.remaining + 60, hours: prev.hours + 1 }));
                  }}>
                    ⏱ Prodуži za 1h ({PRICES[myActiveBooking.type][1]} RSD)
                  </button>
                </div>
              </div>
            ) : (
              <div className="no-booking">
                <FaClock style={{ fontSize: '3rem', color: '#8899cc', marginBottom: '16px' }} />
                <h4 style={{ color: '#b0b8d0' }}>Nema aktivne rezervacije</h4>
                <p style={{ color: '#8899cc' }}>Rezerviši računar u tabu "Rezerviši"</p>
                <button className="btn-pay" onClick={() => setActiveTab('book')}>Rezerviši Sada</button>
              </div>
            )}
          </div>
        )}

        {/* ─── TAB: ISTORIJA ─── */}
        {activeTab === 'history' && (
          <div className="booking-history">
            {history.length === 0 ? (
              <div className="no-booking">
                <FaHistory style={{ fontSize: '3rem', color: '#8899cc', marginBottom: '16px' }} />
                <p style={{ color: '#8899cc' }}>Nema istorije rezervacija</p>
              </div>
            ) : (
              <div className="history-list">
                {history.map(h => (
                  <div key={h.id} className="history-item">
                    <div className="hi-icon">
                      {h.type === 'premium' ? <FaCrown style={{ color: '#a78bfa' }} /> : <FaDesktop style={{ color: '#38bdf8' }} />}
                    </div>
                    <div className="hi-info">
                      <div className="hi-pc">{h.pc} <span className={`hi-badge ${h.type}`}>{h.type}</span></div>
                      <div className="hi-date">{h.date} u {h.time} · {h.hours}h</div>
                    </div>
                    <div className="hi-paid">{h.paid} RSD</div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </Container>
    </div>
  );
}
