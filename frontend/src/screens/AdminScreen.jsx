import { useState } from 'react';
import { Container, Row, Col, Table, Badge, Button, Form } from 'react-bootstrap';
import { useSelector } from 'react-redux';
import { Navigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { FaUsers, FaBox, FaDesktop, FaStar, FaChartBar, FaTrash } from 'react-icons/fa';

const MOCK_USERS = [
  { _id: '1', name: 'Admin', email: 'admin@gamezone.rs', isAdmin: true },
  { _id: '2', name: 'Marko Marković', email: 'marko@gmail.com', isAdmin: false },
  { _id: '3', name: 'Ana Anić', email: 'ana@gmail.com', isAdmin: false },
];

const MOCK_PRODUCTS = [
  { _id: '1', name: 'Logitech G Pro X Superlight 2', category: 'Miševi', price: 9990, countInStock: 8 },
  { _id: '2', name: 'Razer BlackWidow V4 Pro', category: 'Tastature', price: 19990, countInStock: 5 },
  { _id: '3', name: 'HyperX Cloud Alpha S', category: 'Slušalice', price: 12490, countInStock: 12 },
  { _id: '4', name: 'ASUS ROG Swift PG279QM', category: 'Monitori', price: 74990, countInStock: 3 },
];

const MOCK_COMPUTERS = [
  { _id: '1', name: 'PC-01', type: 'Premium', specs: 'RTX 4090 / i9-13900K / 32GB', status: 'slobodan', pricePerHour: 600 },
  { _id: '2', name: 'PC-02', type: 'Premium', specs: 'RTX 4090 / i9-13900K / 32GB', status: 'zauzet', pricePerHour: 600 },
  { _id: '3', name: 'PC-03', type: 'Standard', specs: 'RTX 3070 / i7-12700K / 16GB', status: 'slobodan', pricePerHour: 350 },
  { _id: '4', name: 'PC-04', type: 'Standard', specs: 'RTX 3070 / i7-12700K / 16GB', status: 'zauzet', pricePerHour: 350 },
  { _id: '5', name: 'PC-05', type: 'Standard', specs: 'RTX 3070 / i7-12700K / 16GB', status: 'slobodan', pricePerHour: 350 },
];

const MOCK_REVIEWS = [
  { _id: '1', userName: 'Marko M.', type: 'igraonica', target: 'GameZone Centar', rating: 5, comment: 'Odlično mesto, vrhunska oprema!' },
  { _id: '2', userName: 'Ana A.', type: 'proizvod', target: 'Logitech G Pro X', rating: 4, comment: 'Sjajan miš, preporučujem.' },
];

const AdminScreen = () => {
  const { userInfo } = useSelector(state => state.auth);
  const [activeTab, setActiveTab] = useState('overview');
  const [users, setUsers] = useState(MOCK_USERS);
  const [products, setProducts] = useState(MOCK_PRODUCTS);
  const [computers, setComputers] = useState(MOCK_COMPUTERS);
  const [reviews, setReviews] = useState(MOCK_REVIEWS);

  if (!userInfo?.isAdmin) return <Navigate to='/' />;

  const tabs = [
    { key: 'overview', label: 'Pregled', icon: <FaChartBar /> },
    { key: 'users', label: 'Korisnici', icon: <FaUsers /> },
    { key: 'products', label: 'Proizvodi', icon: <FaBox /> },
    { key: 'computers', label: 'Računari', icon: <FaDesktop /> },
    { key: 'reviews', label: 'Recenzije', icon: <FaStar /> },
  ];

  const toggleComputer = (id) => {
    setComputers(prev => prev.map(pc => pc._id === id
      ? { ...pc, status: pc.status === 'slobodan' ? 'zauzet' : 'slobodan' }
      : pc
    ));
  };

  return (
    <Container fluid className='py-4 px-4'>
      <p className='text-uppercase small fw-bold mb-1' style={{ color: 'var(--neon)', letterSpacing: '0.2em' }}>Upravljanje</p>
      <h1 className='fw-bold display-5 mb-4'>Admin <span style={{ color: 'var(--neon)' }}>Panel</span></h1>

      {/* Tabs */}
      <div className='d-flex gap-2 flex-wrap mb-4'>
        {tabs.map(t => (
          <button key={t.key} onClick={() => setActiveTab(t.key)}
            className='d-flex align-items-center gap-2'
            style={{ background: activeTab === t.key ? 'var(--neon)' : 'rgba(255,255,255,0.05)', border: `1px solid ${activeTab === t.key ? 'var(--neon)' : 'rgba(255,255,255,0.1)'}`, color: activeTab === t.key ? '#000' : 'var(--text-sub)', padding: '8px 18px', borderRadius: 8, cursor: 'pointer', fontWeight: activeTab === t.key ? 700 : 400, transition: 'all 0.2s' }}>
            {t.icon} {t.label}
          </button>
        ))}
      </div>

      {/* Overview */}
      {activeTab === 'overview' && (
        <>
          <Row className='g-3 mb-4'>
            {[
              { label: 'Korisnici', value: users.length, icon: <FaUsers />, color: '#60a5fa' },
              { label: 'Proizvodi', value: products.length, icon: <FaBox />, color: 'var(--neon)' },
              { label: 'Računari', value: computers.length, icon: <FaDesktop />, color: '#f6a623' },
              { label: 'Recenzije', value: reviews.length, icon: <FaStar />, color: '#ff6b6b' },
            ].map(s => (
              <Col xs={6} md={3} key={s.label}>
                <div className='card-dark text-center p-4'>
                  <div style={{ color: s.color, fontSize: '1.8rem' }}>{s.icon}</div>
                  <div style={{ color: s.color, fontSize: '2.5rem', fontWeight: 900 }}>{s.value}</div>
                  <div className='text-sub small'>{s.label}</div>
                </div>
              </Col>
            ))}
          </Row>
          <Row className='g-3'>
            <Col md={6}>
              <div className='card-dark p-4'>
                <h6 className='fw-bold mb-3'>Dostupnost računara</h6>
                <div className='d-flex gap-3'>
                  <span className='badge p-2' style={{ background: 'rgba(0,255,136,0.1)', color: 'var(--neon)', fontSize: '0.9rem' }}>
                    ✅ Slobodni: {computers.filter(c => c.status === 'slobodan').length}
                  </span>
                  <span className='badge p-2 bg-danger' style={{ fontSize: '0.9rem' }}>
                    🔴 Zauzeti: {computers.filter(c => c.status === 'zauzet').length}
                  </span>
                </div>
              </div>
            </Col>
            <Col md={6}>
              <div className='card-dark p-4'>
                <h6 className='fw-bold mb-3'>Poslednje recenzije</h6>
                {reviews.map(r => (
                  <div key={r._id} className='d-flex justify-content-between py-1' style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                    <span className='text-sub small'>{r.userName}</span>
                    <span style={{ color: '#ffd700' }}>{'★'.repeat(r.rating)}</span>
                  </div>
                ))}
              </div>
            </Col>
          </Row>
        </>
      )}

      {/* Users */}
      {activeTab === 'users' && (
        <div className='card-dark p-0' style={{ overflow: 'hidden' }}>
          <Table className='mb-0' style={{ color: 'var(--text)' }}>
            <thead style={{ background: 'rgba(255,255,255,0.04)' }}>
              <tr>
                <th className='px-4 py-3 text-sub fw-semibold'>Ime</th>
                <th className='px-4 py-3 text-sub fw-semibold'>Email</th>
                <th className='px-4 py-3 text-sub fw-semibold'>Rola</th>
                <th className='px-4 py-3 text-sub fw-semibold'>Akcija</th>
              </tr>
            </thead>
            <tbody>
              {users.map(u => (
                <tr key={u._id} style={{ borderColor: 'rgba(255,255,255,0.05)' }}>
                  <td className='px-4 py-3'>{u.name}</td>
                  <td className='px-4 py-3 text-sub'>{u.email}</td>
                  <td className='px-4 py-3'>
                    <Badge style={{ background: u.isAdmin ? 'rgba(255,215,0,0.15)' : 'rgba(255,255,255,0.07)', color: u.isAdmin ? '#ffd700' : 'var(--text-sub)' }}>
                      {u.isAdmin ? 'Admin' : 'Korisnik'}
                    </Badge>
                  </td>
                  <td className='px-4 py-3'>
                    <button className='btn btn-sm btn-outline-danger' onClick={() => { setUsers(prev => prev.filter(x => x._id !== u._id)); toast.success('Korisnik obrisan.'); }}>
                      <FaTrash />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        </div>
      )}

      {/* Products */}
      {activeTab === 'products' && (
        <div className='card-dark p-0' style={{ overflow: 'hidden' }}>
          <Table className='mb-0' style={{ color: 'var(--text)' }}>
            <thead style={{ background: 'rgba(255,255,255,0.04)' }}>
              <tr>
                <th className='px-4 py-3 text-sub fw-semibold'>Naziv</th>
                <th className='px-4 py-3 text-sub fw-semibold'>Kategorija</th>
                <th className='px-4 py-3 text-sub fw-semibold'>Cena</th>
                <th className='px-4 py-3 text-sub fw-semibold'>Na stanju</th>
                <th className='px-4 py-3 text-sub fw-semibold'>Akcija</th>
              </tr>
            </thead>
            <tbody>
              {products.map(p => (
                <tr key={p._id} style={{ borderColor: 'rgba(255,255,255,0.05)' }}>
                  <td className='px-4 py-3'>{p.name}</td>
                  <td className='px-4 py-3'><Badge style={{ background: 'rgba(255,255,255,0.07)', color: 'var(--text-sub)' }}>{p.category}</Badge></td>
                  <td className='px-4 py-3' style={{ color: 'var(--neon)', fontWeight: 700 }}>{p.price.toLocaleString()} RSD</td>
                  <td className='px-4 py-3'><Badge bg={p.countInStock > 0 ? 'success' : 'danger'}>{p.countInStock}</Badge></td>
                  <td className='px-4 py-3'>
                    <button className='btn btn-sm btn-outline-danger' onClick={() => { setProducts(prev => prev.filter(x => x._id !== p._id)); toast.success('Proizvod obrisan.'); }}>
                      <FaTrash />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        </div>
      )}

      {/* Computers */}
      {activeTab === 'computers' && (
        <Row className='g-3'>
          {computers.map(pc => (
            <Col key={pc._id} xs={12} sm={6} md={4} lg={3}>
              <div className='card-dark p-3' style={{ borderColor: pc.status === 'slobodan' ? 'rgba(0,255,136,0.25)' : 'rgba(255,50,50,0.25)' }}>
                <div className='d-flex justify-content-between align-items-center mb-2'>
                  <h6 className='fw-bold mb-0'><FaDesktop className='me-2' />{pc.name}</h6>
                  <Badge bg={pc.status === 'slobodan' ? 'success' : 'danger'}>{pc.status === 'slobodan' ? '🟢' : '🔴'} {pc.status}</Badge>
                </div>
                <p className='text-sub small mb-1'>{pc.specs}</p>
                <p className='small mb-3' style={{ color: pc.type === 'Premium' ? '#a78bfa' : '#60a5fa' }}>
                  {pc.type} · {pc.pricePerHour} RSD/h
                </p>
                <button className={`btn btn-sm w-100 ${pc.status === 'slobodan' ? 'btn-outline-danger' : 'btn-outline-success'}`} onClick={() => toggleComputer(pc._id)}>
                  {pc.status === 'slobodan' ? 'Zauzmi' : 'Oslobodi'}
                </button>
              </div>
            </Col>
          ))}
        </Row>
      )}

      {/* Reviews */}
      {activeTab === 'reviews' && (
        <div className='card-dark p-0' style={{ overflow: 'hidden' }}>
          <Table className='mb-0' style={{ color: 'var(--text)' }}>
            <thead style={{ background: 'rgba(255,255,255,0.04)' }}>
              <tr>
                <th className='px-4 py-3 text-sub fw-semibold'>Korisnik</th>
                <th className='px-4 py-3 text-sub fw-semibold'>Tip</th>
                <th className='px-4 py-3 text-sub fw-semibold'>Za</th>
                <th className='px-4 py-3 text-sub fw-semibold'>Ocena</th>
                <th className='px-4 py-3 text-sub fw-semibold'>Komentar</th>
                <th className='px-4 py-3 text-sub fw-semibold'>Akcija</th>
              </tr>
            </thead>
            <tbody>
              {reviews.map(r => (
                <tr key={r._id} style={{ borderColor: 'rgba(255,255,255,0.05)' }}>
                  <td className='px-4 py-3'>{r.userName}</td>
                  <td className='px-4 py-3'><Badge style={{ background: 'rgba(0,207,255,0.1)', color: '#00cfff' }}>{r.type}</Badge></td>
                  <td className='px-4 py-3 text-sub small'>{r.target}</td>
                  <td className='px-4 py-3' style={{ color: '#ffd700' }}>{'★'.repeat(r.rating)}</td>
                  <td className='px-4 py-3 text-sub small'>{r.comment}</td>
                  <td className='px-4 py-3'>
                    <button className='btn btn-sm btn-outline-danger' onClick={() => { setReviews(prev => prev.filter(x => x._id !== r._id)); toast.success('Recenzija obrisana.'); }}>
                      <FaTrash />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        </div>
      )}
    </Container>
  );
};

export default AdminScreen;
