import { useState } from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { FaGamepad, FaDesktop, FaStar, FaUsers, FaCrown, FaShieldAlt } from 'react-icons/fa';

const PC_TYPES = {
  premium: {
    label: 'Premium', icon: '💎', color: '#a78bfa', colorDim: 'rgba(167,139,250,0.15)',
    pricePerHour: 600,
  },
  standard: {
    label: 'Standard', icon: '🖥️', color: '#60a5fa', colorDim: 'rgba(96,165,250,0.15)',
    pricePerHour: 350,
  },
};

const GAMES = [
  {
    id: 1, name: 'Counter-Strike 2',
    image: 'https://cdn.cloudflare.steamstatic.com/steam/apps/730/header.jpg',
    genre: 'FPS', players: 'Multiplayer', rating: 4.8, color: '#f6a623',
    description: 'Naslednik legendarnog CS:GO. Taktički timski šuter u kome dve ekipe se bore u rundama. Zahteva preciznost, timski rad i stratešku komunikaciju.',
    tags: ['Kompetitivno', 'Timski', 'Taktički'],
    performance: {
      premium: { fps: '400+ FPS', settings: 'Ultra High + 4K', rating: 100 },
      standard: { fps: '240+ FPS', settings: 'Visoko', rating: 88 },
    },
  },
  {
    id: 2, name: 'Valorant',
    image:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT-y4i0UypuZbQnNAGTKpGd3CObEinFNu1rzg&s',
    genre: 'FPS', players: 'Multiplayer', rating: 4.7, color: '#ff4655',
    description: 'Riot-ov taktički šuter koji kombinuje preciznu pucnjavu sa unikatnim sposobnostima agenata. Svaki agent menja tok igre na jedinstven način.',
    tags: ['Kompetitivno', 'Agenti', 'Timski'],
    performance: {
      premium: { fps: '360+ FPS', settings: 'Maksimalno', rating: 100 },
      standard: { fps: '200+ FPS', settings: 'Visoko', rating: 90 },
    },
  },
  {
    id: 3, name: 'Fortnite',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRME4Wib4fHeaj03uSi902HYDNVlxejE8IDCw&s',
    genre: 'Battle Royale', players: 'Multiplayer', rating: 4.5, color: '#00d4ff',
    description: 'Najpopularniji Battle Royale na svetu. 100 igrača pada na ostrvo i bore se do poslednjeg. Jedinstven sistem građenja pravi razliku između igrača.',
    tags: ['Battle Royale', 'Gradnja', 'Free-to-Play'],
    performance: {
      premium: { fps: '240+ FPS', settings: 'Epic + RT', rating: 95 },
      standard: { fps: '144+ FPS', settings: 'Visoko', rating: 78 },
    },
  },
  {
    id: 4, name: 'League of Legends',
    image: 'https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/565197caf987af4e4da307df6e2b235a28714736-837x469.jpg',
    genre: 'MOBA', players: '5v5', rating: 4.6, color: '#c8aa6e',
    description: 'Najigranija MOBA igra na svetu. Dva tima od po 5 igrača se bore da unište bazu protivnika. Preko 160 šampiona, svaki sa unikatnim sposobnostima.',
    tags: ['MOBA', 'Strateški', 'Timski'],
    performance: {
      premium: { fps: '360+ FPS', settings: 'Maksimalno', rating: 100 },
      standard: { fps: '300+ FPS', settings: 'Maksimalno', rating: 100 },
    },
  },
  {
    id: 5, name: 'EA FC 25',
    image: 'https://cdn.cloudflare.steamstatic.com/steam/apps/2195250/header.jpg',
    genre: 'Sports', players: '1v1 / Online', rating: 4.3, color: '#00d4a0',
    description: 'FIFA naslednik sa svim licenciranim ligama i klubovima. Realistična fizika lopte, poboljšana veštačka inteligencija i novi sistem driblinga.',
    tags: ['Fudbal', 'Sports', 'Online'],
    performance: {
      premium: { fps: '180+ FPS', settings: 'Ultra', rating: 92 },
      standard: { fps: '120+ FPS', settings: 'Visoko', rating: 80 },
    },
  },
  {
    id: 6, name: 'GTA V',
    image: 'https://cdn.cloudflare.steamstatic.com/steam/apps/271590/header.jpg',
    genre: 'Open World', players: 'Single / Online', rating: 4.9, color: '#00a8ff',
    description: 'Kultna open-world igra u fiktivnom Los Angelesu. Tri protagoniste, neverovatna priča i beskrajni GTA Online koji nikad ne dosađuje.',
    tags: ['Open World', 'Online', 'Akcija'],
    performance: {
      premium: { fps: '144+ FPS', settings: 'Ultra + Mods', rating: 90 },
      standard: { fps: '100+ FPS', settings: 'Visoko', rating: 75 },
    },
  },
  {
    id: 7, name: 'Call of Duty:Black Ops 6',
      image: 'https://cdn.cloudflare.steamstatic.com/steam/apps/2933620/header.jpg',
    genre: 'Sandbox', players: 'Single / Multi', rating: 4.8, color: '#e8a000',
    description: 'Najnoviji Call of Duty donosi intenzivnu single-player kampanju i brutalni multiplayer. Black Ops 6 uvodi novi sistem kretanja — Omnimovement — koji omogućava pucanje iz svih pozicija.',
    tags: ['FPS', 'Multiplayer', 'Kampanja'],
    performance: {
      premium: { fps: '500+ FPS', settings: 'Maks + RTX Shaders', rating: 100 },
      standard: { fps: '300+ FPS', settings: 'Maks + Shaders', rating: 95 },
    }
  },
  {
    id: 8, name: 'Cyberpunk 2077',
    image: 'https://cdn.cloudflare.steamstatic.com/steam/apps/1091500/header.jpg',
    genre: 'RPG', players: 'Single Player', rating: 4.7, color: '#fcee09',
    description: 'Spektakularni open-world RPG u distopijskom Night Cityju. Neverovatna grafika, duboka priča i sloboda izbora čine ovu igru jedinstvenim iskustvom.',
    tags: ['RPG', 'Open World', 'Story'],
    performance: {
      premium: { fps: '120+ FPS', settings: 'Ultra + RT Overdrive', rating: 88 },
      standard: { fps: '60+ FPS', settings: 'Srednje-Visoko', rating: 65 },
    },
  },
];

const GENRES = ['Sve', ...new Set(GAMES.map(g => g.genre))];

const PerfBar = ({ rating, color }) => (
  <div style={{ height: 5, background: 'rgba(255,255,255,0.07)', borderRadius: 3, overflow: 'hidden' }}>
    <div style={{ width: `${rating}%`, height: '100%', background: color, borderRadius: 3, transition: 'width 0.8s ease' }} />
  </div>
);

const GameCard = ({ game, pcType }) => {
  const perf = game.performance[pcType];
  const pc = PC_TYPES[pcType];
  return (
    <div className='card-dark h-100 game-card-hybrid' style={{ padding: 0, overflow: 'hidden' }}>
      <div style={{ position: 'relative' }}>
        <img
          src={game.image} alt={game.name}
          style={{ width: '100%', height: 160, objectFit: 'cover' }}
          onError={e => { e.target.src = `https://placehold.co/460x160/16181c/00ff88?text=${encodeURIComponent(game.name)}`; }}
        />
        <span className='badge' style={{ position: 'absolute', top: 10, left: 10, background: 'rgba(0,0,0,0.7)', color: game.color, border: `1px solid ${game.color}55`, fontSize: '0.7rem' }}>
          {game.genre}
        </span>
        <span style={{ position: 'absolute', top: 10, right: 10, fontSize: '0.75rem', background: 'rgba(0,0,0,0.7)', color: '#ffd700', padding: '2px 8px', borderRadius: 10 }}>
          ★ {game.rating}
        </span>
      </div>
      <div className='p-3'>
        <h6 className='fw-bold mb-1'>{game.name}</h6>
        <div className='d-flex gap-1 flex-wrap mb-2'>
          {game.tags.map(t => (
            <span key={t} className='badge' style={{ background: 'rgba(255,255,255,0.07)', color: 'var(--text-sub)', fontSize: '0.65rem' }}>{t}</span>
          ))}
        </div>
        <p className='text-sub small mb-3' style={{ fontSize: '0.8rem', lineHeight: 1.5 }}>{game.description}</p>
        <div style={{ borderTop: '1px solid rgba(255,255,255,0.07)', paddingTop: 10 }}>
          <div className='d-flex justify-content-between mb-1'>
            <small style={{ color: game.color }}>⚡ {perf.fps}</small>
            <small style={{ color: pc.color }}>{pc.icon} {perf.settings}</small>
          </div>
          <PerfBar rating={perf.rating} color={game.color} />
        </div>
      </div>
    </div>
  );
};

const GameDetailRow = ({ game }) => (
  <div className='card-dark mb-4'>
    <Row className='g-0'>
      <Col md={4} style={{ minHeight: 200 }}>
        <img src={game.image} alt={game.name} style={{ width: '100%', height: '100%', minHeight: 200, objectFit: 'cover', borderRadius: '12px 0 0 12px' }}
          onError={e => { e.target.src = `https://placehold.co/400x220/16181c/00ff88?text=${encodeURIComponent(game.name)}`; }}
        />
      </Col>
      <Col md={8}>
        <div className='p-4'>
          <div className='d-flex align-items-center gap-2 mb-1'>
            <h4 className='fw-bold mb-0' style={{ color: game.color }}>{game.name}</h4>
            <span className='badge' style={{ background: `${game.color}22`, color: game.color, border: `1px solid ${game.color}44` }}>{game.genre}</span>
          </div>
          <div className='d-flex gap-3 mb-3'>
            <span className='text-sub small'><FaUsers size={11} className='me-1' />{game.players}</span>
            <span className='text-sub small'>★ {game.rating}/5.0</span>
          </div>
          <p className='text-sub mb-4' style={{ lineHeight: 1.7 }}>{game.description}</p>

          <Row className='g-3'>
            {(['standard', 'premium']).map(type => {
              const perf = game.performance[type];
              const pc = PC_TYPES[type];
              return (
                <Col sm={6} key={type}>
                  <div style={{ background: pc.colorDim, border: `1px solid ${pc.color}33`, borderRadius: 10, padding: '12px' }}>
                    <div className='d-flex align-items-center gap-2 mb-2'>
                      <span>{pc.icon}</span>
                      <span style={{ color: pc.color, fontWeight: 700, fontSize: '0.9rem' }}>{pc.label} PC</span>
                      <span className='ms-auto text-sub' style={{ fontSize: '0.7rem' }}>{pc.pricePerHour} RSD/h</span>
                    </div>
                    <div className='d-flex gap-3 mb-2'>
                      <div className='text-center'>
                        <div style={{ color: pc.color, fontWeight: 800, fontSize: '1rem' }}>{perf.fps}</div>
                        <div className='text-sub' style={{ fontSize: '0.65rem' }}>FPS</div>
                      </div>
                      <div>
                        <div style={{ fontSize: '0.8rem' }}>{perf.settings}</div>
                        <div className='text-sub' style={{ fontSize: '0.65rem' }}>Podešavanja</div>
                      </div>
                    </div>
                    <PerfBar rating={perf.rating} color={pc.color} />
                    <div className='d-flex justify-content-between mt-1'>
                      <small className='text-sub'>Performansa</small>
                      <small style={{ color: pc.color, fontWeight: 700 }}>{perf.rating}%</small>
                    </div>
                  </div>
                </Col>
              );
            })}
          </Row>
        </div>
      </Col>
    </Row>
  </div>
);

const GamesScreen = () => {
  const [genre, setGenre] = useState('Sve');
  const [pcType, setPcType] = useState('premium');
  const [view, setView] = useState('grid');
  const filtered = genre === 'Sve' ? GAMES : GAMES.filter(g => g.genre === genre);

  return (
    <div>
      <div style={{ background: 'var(--bg-card)', borderBottom: '1px solid var(--neon-dim)' }}>
        <Container className='py-5'>
          <p className='text-uppercase small fw-bold mb-2' style={{ color: 'var(--neon)', letterSpacing: '0.2em' }}>Dostupno u igraonici</p>
          <h1 className='fw-bold display-5 mb-2'>Gaming <span style={{ color: 'var(--neon)' }}>naslovi</span></h1>
          <p className='text-sub mb-0' style={{ maxWidth: 520 }}>
            {GAMES.length} igara instaliranih na svim računarima · Performanse prikazane po tipu PC-ja
          </p>
        </Container>
      </div>

      <Container className='py-5'>
        {/* Controls row */}
        <div className='d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4'>
          {/* Genre filter */}
          <div className='d-flex flex-wrap gap-2'>
            {GENRES.map(g => (
              <button key={g} onClick={() => setGenre(g)}
                style={{ background: genre === g ? 'var(--neon)' : 'rgba(255,255,255,0.05)', border: `1px solid ${genre === g ? 'var(--neon)' : 'rgba(255,255,255,0.1)'}`, color: genre === g ? '#000' : 'var(--text-sub)', padding: '5px 14px', borderRadius: 20, cursor: 'pointer', fontWeight: genre === g ? 700 : 400, fontSize: '0.85rem', transition: 'all 0.2s' }}>
                {g}
              </button>
            ))}
          </div>
          {/* View + PC toggle */}
          <div className='d-flex gap-2'>
            {view === 'grid' && (['standard', 'premium']).map(type => {
              const pc = PC_TYPES[type];
              return (
                <button key={type} onClick={() => setPcType(type)}
                  style={{ background: pcType === type ? pc.colorDim : 'rgba(255,255,255,0.04)', border: `1px solid ${pcType === type ? pc.color : 'rgba(255,255,255,0.1)'}`, color: pcType === type ? pc.color : 'var(--text-sub)', padding: '5px 14px', borderRadius: 8, cursor: 'pointer', fontSize: '0.85rem', fontWeight: pcType === type ? 700 : 400, transition: 'all 0.2s' }}>
                  {pc.icon} {pc.label}
                </button>
              );
            })}
            <button onClick={() => setView(v => v === 'grid' ? 'detail' : 'grid')}
              style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: 'var(--text-sub)', padding: '5px 14px', borderRadius: 8, cursor: 'pointer', fontSize: '0.85rem' }}>
              {view === 'grid' ? '📋 Detalji' : '🎮 Kartice'}
            </button>
          </div>
        </div>

        {view === 'grid' ? (
          <Row className='g-4'>
            {filtered.map(game => (
              <Col key={game.id} xs={12} sm={6} lg={3}>
                <GameCard game={game} pcType={pcType} />
              </Col>
            ))}
          </Row>
        ) : (
          filtered.map(game => <GameDetailRow key={game.id} game={game} />)
        )}
      </Container>
    </div>
  );
};

export default GamesScreen;
