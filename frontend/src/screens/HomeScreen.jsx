import { Link } from 'react-router-dom';
import { Row, Col, Container } from 'react-bootstrap';

const services = [
  { icon: '🖥️', title: 'Gaming PC', desc: 'RTX 4090, 240Hz monitori, mehaničke tastature.' },
  { icon: '🕹️', title: 'Konzole', desc: 'PlayStation 5 i Xbox Series X za iznajmljivanje.' },
  { icon: '🎧', title: 'VR Iskustvo', desc: 'Zaronite u virtuelnu stvarnost sa Meta Quest 3.' },
  { icon: '🏆', title: 'Turniri', desc: 'Nedeljni turniri sa nagradama za pobednike.' },
  { icon: '🛒', title: 'Oprema', desc: 'Kupujte gaming periferije po povoljnim cenama.' },
  { icon: '☕', title: 'Gaming Bar', desc: 'Napici i grickalice tokom vaše gaming sesije.' },
];


const FLOATING_GAMES = [
  { name: 'CS2',       img: 'https://cdn.cloudflare.steamstatic.com/steam/apps/730/header.jpg',     top: '8%',  left: '3%',  size: 130, duration: 6.2, delay: 0   },
  { name: 'Valorant',  img: 'https://images.igdb.com/igdb/image/upload/t_screenshot_big/sc8ya5.jpg', top: '20%', left: '76%', size: 140, duration: 7.1, delay: 1.2 },
  { name: 'Fortnite',  img: 'https://images.igdb.com/igdb/image/upload/t_screenshot_big/sceqkh.jpg', top: '55%', left: '5%',  size: 125, duration: 5.8, delay: 0.7 },
  { name: 'LoL',       img: 'https://cdn.cloudflare.steamstatic.com/steam/apps/2801580/header.jpg', top: '70%', left: '73%', size: 135, duration: 8.0, delay: 2.1 },
  { name: 'GTA V',     img: 'https://cdn.cloudflare.steamstatic.com/steam/apps/271590/header.jpg',  top: '80%', left: '35%', size: 125, duration: 6.6, delay: 1.5 },
  { name: 'Call of Duty: BO6', img: 'https://cdn.cloudflare.steamstatic.com/steam/apps/2933620/header.jpg', top: '12%', left: '53%', size: 128, duration: 7.4, delay: 3.0 },
  { name: 'Cyberpunk', img: 'https://cdn.cloudflare.steamstatic.com/steam/apps/1091500/header.jpg', top: '42%', left: '80%', size: 132, duration: 9.0, delay: 0.4 },
  { name: 'EA FC 25',  img: 'https://cdn.cloudflare.steamstatic.com/steam/apps/2195250/header.jpg', top: '88%', left: '12%', size: 120, duration: 6.0, delay: 2.5 },
];


const FloatingLogos = () => (
  <div className='floating-space'>
    
    {Array.from({ length: 60 }).map((_, i) => (
      <div key={i} className='star' style={{
        top: `${Math.random() * 100}%`,
        left: `${Math.random() * 100}%`,
        width: Math.random() * 2.5 + 0.5,
        height: Math.random() * 2.5 + 0.5,
        animationDelay: `${Math.random() * 4}s`,
        animationDuration: `${Math.random() * 3 + 2}s`,
      }} />
    ))}

    
    {FLOATING_GAMES.map((game) => (
      <div key={game.name} className='floating-logo' style={{
        top: game.top,
        left: game.left,
        animationDuration: `${game.duration}s`,
        animationDelay: `${game.delay}s`,
      }}>
        <img
          src={game.img}
          alt={game.name}
          style={{ width: game.size }}
          onError={e => { e.target.style.display = 'none'; }}
        />
      </div>
    ))}
  </div>
);

const HomeScreen = () => {
  return (
    <div>
      {/* Hero */}
      <section className='hero-section d-flex align-items-center' style={{ minHeight: '88vh', position: 'relative', overflow: 'hidden' }}>
        <FloatingLogos />
        <Container className='py-5' style={{ position: 'relative', zIndex: 2 }}>
          <Row className='align-items-center'>
            <Col lg={6}>
              <p className='text-uppercase small fw-bold mb-2' style={{ color: 'var(--neon)', letterSpacing: '0.2em' }}>
                ▶ Novi Sad · Srbija
              </p>
              <h1 className='display-3 fw-black mb-4 lh-1'>
                Naredni nivo<br />
                <span style={{ color: 'var(--neon)' }}>gaming</span><br />
                iskustva
              </h1>
              <p className='lead text-sub mb-4' style={{ maxWidth: 460 }}>
                Premium gaming centar sa najnovijom opremom, turnirima i prodajom gaming periferija.
              </p>
              <div className='d-flex gap-3 flex-wrap'>
                <Link to='/shop' className='btn btn-neon btn-lg px-4'>Pregledaj opremu →</Link>
                <Link to='/register' className='btn btn-outline-light btn-lg px-4'>Registruj se</Link>
              </div>
            </Col>
            <Col lg={6} className='d-none d-lg-flex justify-content-center align-items-center'>
              <div className='hero-logo-wrapper'>
                <img src='/logo.jpg' alt='GameZone' className='hero-logo-img' />
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Stats */}
      <div style={{ background: 'var(--bg-card)', borderTop: '1px solid var(--neon-dim)', borderBottom: '1px solid var(--neon-dim)' }}>
        <Container className='py-3'>
          <Row className='text-center'>
            {[['50+', 'Gaming računara'], ['5000+', 'Zadovoljnih igrača'], ['24/7', 'Otvoreno'], ['15+', 'Godina iskustva']].map(([num, label]) => (
              <Col key={label} xs={6} md={3} className='py-2'>
                <div className='fw-black fs-3' style={{ color: 'var(--neon)' }}>{num}</div>
                <div className='text-sub small'>{label}</div>
              </Col>
            ))}
          </Row>
        </Container>
      </div>

      {/* Najnoviji proizvodi */}
      <Container className='py-5'>
        <div className='text-center mb-5'>
          <p className='text-uppercase small fw-bold mb-2' style={{ color: 'var(--neon)', letterSpacing: '0.2em' }}>Iz kataloga</p>
          <h2 className='display-5 fw-bold'>Novi <span style={{ color: 'var(--neon)' }}>proizvodi</span></h2>
        </div>
        <div className='text-center py-4'>
          <Link to='/shop' className='btn btn-neon border-0 btn-lg px-5'>
            Pogledaj sve proizvode →
          </Link>
        </div>
        <div className='text-center mt-4'>
          <Link to='/shop' className='btn btn-outline-light px-4'>Pogledaj sve →</Link>
        </div>
      </Container>

      {/* Usluge */}
      <div style={{ background: 'var(--bg-card)', borderTop: '1px solid var(--neon-dim)' }}>
        <Container className='py-5'>
          <div className='text-center mb-5'>
            <p className='text-uppercase small fw-bold mb-2' style={{ color: 'var(--neon)', letterSpacing: '0.2em' }}>Šta nudimo</p>
            <h2 className='display-5 fw-bold'>Naše <span style={{ color: 'var(--neon)' }}>usluge</span></h2>
          </div>
          <Row className='g-4'>
            {services.map((s) => (
              <Col key={s.title} md={6} lg={4}>
                <div className='card-dark h-100 p-4'>
                  <div style={{ fontSize: 36, marginBottom: 12 }}>{s.icon}</div>
                  <h5 className='fw-bold mb-2'>{s.title}</h5>
                  <p className='text-sub small mb-0'>{s.desc}</p>
                </div>
              </Col>
            ))}
          </Row>
        </Container>
      </div>

      {/* CTA */}
      <div style={{ borderTop: '1px solid var(--neon-dim)' }}>
        <Container className='py-5 text-center'>
          <h2 className='fw-bold display-6 mb-3'>Spreman za igru?</h2>
          <p className='text-sub mb-4'>Registruj se i dobij pristup ekskluzivnim ponudama.</p>
          <Link to='/register' className='btn btn-neon btn-lg px-5'>Počni sada →</Link>
        </Container>
      </div>
    </div>
  );
};

export default HomeScreen;
