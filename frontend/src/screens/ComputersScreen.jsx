import { useState } from 'react';
import { Container, Row, Col, Badge, ProgressBar } from 'react-bootstrap';

const COMPUTERS = {
  standard: {
    type: 'Standard',
    icon: '🖥️',
    tagline: 'Solidna osnova za svaki žanr',
    pricePerHour: 350,
    color: '#60a5fa',
    colorDim: 'rgba(96, 165, 250, 0.15)',
    totalCount: 30,
    available: 18,
    specs: {
      cpu: { label: 'Procesor', value: 'Intel Core i5-12400F (6 jezgara / 12 niti, do 4.4GHz)', icon: '⚙️' },
      gpu: { label: 'Grafička kartica', value: 'NVIDIA GeForce RTX 3060 12GB GDDR6', icon: '🎮' },
      ram: { label: 'RAM memorija', value: '16GB DDR4 3200MHz Dual Channel', icon: '🔵' },
      storage: { label: 'Disk', value: '512GB NVMe SSD (Samsung 970 EVO)', icon: '💾' },
      monitor: { label: 'Monitor', value: '24" Full HD 1920×1080 @ 144Hz, 1ms', icon: '📺' },
      keyboard: { label: 'Tastatura', value: 'Logitech G213 Membrane RGB', icon: '⌨️' },
      mouse: { label: 'Miš', value: 'Logitech G203 8000 DPI', icon: '🖱️' },
      headset: { label: 'Slušalice', value: 'HyperX Cloud Stinger Stereo', icon: '🎧' },
      os: { label: 'Operativni sistem', value: 'Windows 11 Pro (licenciran)', icon: '🪟' },
      internet: { label: 'Internet', value: 'Fiber 1 Gbps / PC (dedicated)', icon: '🌐' },
    },
    games: [
      { name: 'Fortnite', settings: 'Visoko', fps: 165, max: 240 },
      { name: 'CS2', settings: 'Visoko', fps: 200, max: 300 },
      { name: 'League of Legends', settings: 'Ultra', fps: 144, max: 144 },
      { name: 'Valorant', settings: 'Ultra', fps: 144, max: 144 },
      { name: 'GTA V', settings: 'Visoko', fps: 90, max: 144 },
      { name: 'Minecraft', settings: 'Optifine Ultra', fps: 120, max: 144 },
      { name: 'FIFA 25', settings: 'Ultra', fps: 120, max: 144 },
      { name: 'Cyberpunk 2077', settings: 'Srednje', fps: 60, max: 144 },
    ],
    pros: ['Odličan za kompetitivne igre', 'Stabilan 144Hz gaming', 'Brzi NVMe SSD', 'Povoljnija cena'],
    cons: ['Ne podržava VR', 'Ograničeno za Ultra 4K', 'Bez ray-tracing-a'],
  },
  premium: {
    type: 'Premium',
    icon: '💎',
    tagline: 'Ultimativno gaming iskustvo',
    pricePerHour: 600,
    color: '#a78bfa',
    colorDim: 'rgba(167, 139, 250, 0.15)',
    totalCount: 20,
    available: 7,
    specs: {
      cpu: { label: 'Procesor', value: 'Intel Core i9-13900K (24 jezgra / 32 niti, do 5.8GHz)', icon: '⚙️' },
      gpu: { label: 'Grafička kartica', value: 'NVIDIA GeForce RTX 4090 24GB GDDR6X', icon: '🎮' },
      ram: { label: 'RAM memorija', value: '32GB DDR5 6000MHz Dual Channel', icon: '🔵' },
      storage: { label: 'Disk', value: '1TB NVMe SSD Gen4 (Samsung 990 PRO)', icon: '💾' },
      monitor: { label: 'Monitor', value: '27" WQHD 2560×1440 @ 240Hz, 0.5ms G-Sync', icon: '📺' },
      keyboard: { label: 'Tastatura', value: 'SteelSeries Apex Pro TKL (OmniPoint 2.0)', icon: '⌨️' },
      mouse: { label: 'Miš', value: 'Logitech G Pro X Superlight 2 (63g)', icon: '🖱️' },
      headset: { label: 'Slušalice', value: 'HyperX Cloud Alpha Wireless 7.1', icon: '🎧' },
      os: { label: 'Operativni sistem', value: 'Windows 11 Pro (licenciran)', icon: '🪟' },
      internet: { label: 'Internet', value: 'Fiber 1 Gbps / PC (dedicated) + Wi-Fi 6E', icon: '🌐' },
      vr: { label: 'VR Support', value: 'Meta Quest 3 (na zahtev, +200 RSD/h)', icon: '🥽' },
    },
    games: [
      { name: 'Fortnite', settings: 'Ultra + Ray Tracing', fps: 240, max: 240 },
      { name: 'CS2', settings: 'Ultra + 4K', fps: 300, max: 300 },
      { name: 'Cyberpunk 2077', settings: 'Ultra + Ray Tracing + DLSS 3', fps: 120, max: 240 },
      { name: 'Red Dead Redemption 2', settings: 'Ultra 4K', fps: 100, max: 240 },
      { name: 'Hogwarts Legacy', settings: 'Ultra + Ray Tracing', fps: 90, max: 240 },
      { name: 'Call of Duty: MW3', settings: 'Ultra 4K', fps: 240, max: 240 },
      { name: 'Assassin\'s Creed Mirage', settings: 'Ultra 4K', fps: 120, max: 240 },
      { name: 'Alan Wake 2', settings: 'Ultra + Path Tracing', fps: 80, max: 240 },
    ],
    pros: ['Može sve na Ultra podešavanjima', 'VR spreman', 'Ray Tracing & DLSS 3', '240Hz za kompetitivce', 'Najnovija oprema'],
    cons: ['Skuplja cena po satu'],
  },
};

const FpsBar = ({ fps, max, color }) => {
  const pct = Math.round((fps / max) * 100);
  return (
    <div className='mb-2'>
      <div style={{ height: 6, background: 'rgba(255,255,255,0.07)', borderRadius: 3, overflow: 'hidden' }}>
        <div style={{ width: `${pct}%`, height: '100%', background: color, borderRadius: 3, transition: 'width 0.8s ease' }} />
      </div>
    </div>
  );
};

const ComputerCard = ({ data, selected, onSelect }) => {
  const availPct = Math.round((data.available / data.totalCount) * 100);
  return (
    <div className='card-dark h-100' style={{ border: `2px solid ${selected ? data.color : 'rgba(255,255,255,0.07)'}`, cursor: 'pointer', transition: 'all 0.2s' }}
      onClick={onSelect}>
      <div className='d-flex align-items-center gap-3 mb-3'>
        <div className='d-flex align-items-center justify-content-center rounded' style={{ width: 60, height: 60, background: data.colorDim, fontSize: 32 }}>
          {data.icon}
        </div>
        <div>
          <h4 className='fw-black mb-0' style={{ color: data.color }}>{data.type}</h4>
          <p className='text-sub small mb-0'>{data.tagline}</p>
        </div>
        {selected && <span className='ms-auto badge' style={{ background: data.color, color: '#000' }}>✓ Izabrano</span>}
      </div>

      <div className='d-flex align-items-center justify-content-between mb-3'>
        <div>
          <span className='fw-black' style={{ fontSize: '1.6rem', color: data.color }}>
            {data.pricePerHour.toLocaleString('sr-RS')}
          </span>
          <span className='text-sub ms-1 small'>RSD/sat</span>
        </div>
        <div className='text-end'>
          <span className='fw-semibold' style={{ color: data.available > 5 ? '#4ade80' : '#fb923c' }}>
            {data.available}/{data.totalCount}
          </span>
          <p className='text-sub mb-0' style={{ fontSize: '0.7rem' }}>slobodnih</p>
        </div>
      </div>

      <div style={{ height: 4, background: 'rgba(255,255,255,0.07)', borderRadius: 2, marginBottom: 16 }}>
        <div style={{ width: `${availPct}%`, height: '100%', background: data.available > 5 ? '#4ade80' : '#fb923c', borderRadius: 2 }} />
      </div>

      <div className='row g-1'>
        {Object.values(data.specs).slice(0, 4).map((s) => (
          <div key={s.label} className='col-12'>
            <div className='d-flex align-items-center gap-2' style={{ fontSize: '0.8rem' }}>
              <span>{s.icon}</span>
              <span className='text-sub'>{s.label}:</span>
              <span className='fw-semibold text-truncate'>{s.value.split('(')[0].trim()}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const ComputersScreen = () => {
  const [selected, setSelected] = useState('premium');
  const pc = COMPUTERS[selected];

  return (
    <div>
      {/* Hero */}
      <div style={{ background: 'var(--bg-card)', borderBottom: '1px solid var(--neon-dim)' }}>
        <Container className='py-5'>
          <p className='text-uppercase small fw-bold mb-2' style={{ color: 'var(--neon)', letterSpacing: '0.2em' }}>Naša oprema</p>
          <h1 className='fw-bold display-5 mb-2'>Računari u <span style={{ color: 'var(--neon)' }}>igraonici</span></h1>
          <p className='text-sub mb-0' style={{ maxWidth: 540 }}>
            Izaberi tip računara koji odgovara tvojim potrebama. Svi računari su sa licenciranim Windowsom, 1Gbps internetom i profesionalnom opremom.
          </p>
        </Container>
      </div>

      <Container className='py-5'>
        {/* Izbor tipa */}
        <Row className='g-4 mb-5'>
          <Col md={6}>
            <ComputerCard data={COMPUTERS.standard} selected={selected === 'standard'} onSelect={() => setSelected('standard')} />
          </Col>
          <Col md={6}>
            <ComputerCard data={COMPUTERS.premium} selected={selected === 'premium'} onSelect={() => setSelected('premium')} />
          </Col>
        </Row>

        {/* Detaljan prikaz izabranog */}
        <div style={{ borderTop: `2px solid ${pc.color}`, paddingTop: 40 }}>
          <div className='d-flex align-items-center gap-3 mb-5'>
            <span style={{ fontSize: 48 }}>{pc.icon}</span>
            <div>
              <h2 className='fw-black mb-1' style={{ color: pc.color }}>{pc.type} PC — Detaljna specifikacija</h2>
              <p className='text-sub mb-0'>{pc.tagline}</p>
            </div>
          </div>

          <Row className='g-4'>
            {/* Specs */}
            <Col lg={5}>
              <div className='card-dark h-100' style={{ border: `1px solid ${pc.color}33` }}>
                <h5 className='fw-bold mb-4 d-flex align-items-center gap-2'>
                  <span style={{ color: pc.color }}>⚙</span> Tehničke specifikacije
                </h5>
                <div className='d-flex flex-column gap-3'>
                  {Object.values(pc.specs).map((s) => (
                    <div key={s.label}>
                      <div className='d-flex align-items-start gap-2'>
                        <span style={{ fontSize: 18, marginTop: 1 }}>{s.icon}</span>
                        <div>
                          <p className='text-sub mb-0' style={{ fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.06em' }}>{s.label}</p>
                          <p className='fw-semibold mb-0' style={{ fontSize: '0.88rem' }}>{s.value}</p>
                        </div>
                      </div>
                      <hr style={{ borderColor: 'rgba(255,255,255,0.05)', margin: '10px 0 0' }} />
                    </div>
                  ))}
                </div>
              </div>
            </Col>

            {/* FPS Benchmarks */}
            <Col lg={7}>
              <div className='card-dark mb-4' style={{ border: `1px solid ${pc.color}33` }}>
                <h5 className='fw-bold mb-4 d-flex align-items-center gap-2'>
                  <span style={{ color: pc.color }}>📊</span> Gaming performanse (prosečan FPS)
                </h5>
                <div className='d-flex flex-column gap-3'>
                  {pc.games.map((g) => (
                    <div key={g.name}>
                      <div className='d-flex justify-content-between align-items-center mb-1'>
                        <div>
                          <span className='fw-semibold'>{g.name}</span>
                          <span className='text-sub ms-2' style={{ fontSize: '0.75rem' }}>({g.settings})</span>
                        </div>
                        <span className='fw-black' style={{ color: pc.color, minWidth: 70, textAlign: 'right' }}>
                          ~{g.fps} FPS
                        </span>
                      </div>
                      <FpsBar fps={g.fps} max={g.max} color={pc.color} />
                    </div>
                  ))}
                </div>
              </div>

              {/* Pros & Cons */}
              <Row className='g-3'>
                <Col sm={6}>
                  <div className='card-dark' style={{ border: '1px solid rgba(74, 222, 128, 0.2)' }}>
                    <h6 className='fw-bold mb-3' style={{ color: '#4ade80' }}>✓ Prednosti</h6>
                    {pc.pros.map((p) => (
                      <div key={p} className='d-flex align-items-start gap-2 mb-2'>
                        <span style={{ color: '#4ade80', marginTop: 2, flexShrink: 0 }}>✓</span>
                        <span style={{ fontSize: '0.85rem' }}>{p}</span>
                      </div>
                    ))}
                  </div>
                </Col>
                <Col sm={6}>
                  <div className='card-dark' style={{ border: '1px solid rgba(251, 146, 60, 0.2)' }}>
                    <h6 className='fw-bold mb-3' style={{ color: '#fb923c' }}>— Ograničenja</h6>
                    {pc.cons.map((c) => (
                      <div key={c} className='d-flex align-items-start gap-2 mb-2'>
                        <span style={{ color: '#fb923c', marginTop: 2, flexShrink: 0 }}>—</span>
                        <span style={{ fontSize: '0.85rem' }}>{c}</span>
                      </div>
                    ))}
                  </div>
                </Col>
              </Row>
            </Col>
          </Row>
        </div>

        {/* Poređenje tabela */}
        <div className='mt-5'>
          <h3 className='fw-bold mb-4 text-center'>Direktno <span style={{ color: 'var(--neon)' }}>poređenje</span></h3>
          <div className='card-dark' style={{ overflowX: 'auto' }}>
            <table className='table table-dark mb-0' style={{ '--bs-table-bg': 'transparent' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid var(--neon-dim)' }}>
                  <th style={{ color: 'var(--text)' }}>Karakteristika</th>
                  <th style={{ color: COMPUTERS.standard.color }}>🖥️ Standard</th>
                  <th style={{ color: COMPUTERS.premium.color }}>💎 Premium</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ['Cena po satu', '350 RSD', '600 RSD'],
                  ['Grafička kartica', 'RTX 3060 12GB', 'RTX 4090 24GB'],
                  ['Procesor', 'i5-12400F', 'i9-13900K'],
                  ['RAM', '16GB DDR4', '32GB DDR5'],
                  ['Monitor', '144Hz 1080p', '240Hz 1440p'],
                  ['Ray Tracing', '⚠ Delimično', '✓ Puno'],
                  ['VR podrška', '✗ Ne', '✓ Da (opcija)'],
                  ['DLSS / FSR', '✓ FSR 2.0', '✓ DLSS 3 + FSR 3'],
                  ['Tastatura', 'Membrane', 'Mehanička'],
                  ['Dostupno mesta', `${COMPUTERS.standard.available}/${COMPUTERS.standard.totalCount}`, `${COMPUTERS.premium.available}/${COMPUTERS.premium.totalCount}`],
                ].map(([feat, std, prem]) => (
                  <tr key={feat} style={{ borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
                    <td className='text-sub'>{feat}</td>
                    <td style={{ color: COMPUTERS.standard.color }}>{std}</td>
                    <td style={{ color: COMPUTERS.premium.color }}>{prem}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </Container>
    </div>
  );
};

export default ComputersScreen;
