import { useState } from 'react';
import { Container, Row, Col, Table, Badge, Button, Form, Modal } from 'react-bootstrap';
import { useSelector } from 'react-redux';
import { Navigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { FaUsers, FaBox, FaDesktop, FaStar, FaChartBar, FaTrash, FaPlus } from 'react-icons/fa';
import { useGetUsersQuery, useDeleteUserMutation, useUpdateUserMutation } from '../slices/usersApiSlice';
import { useGetProductsQuery, useDeleteProductMutation } from '../slices/productsApiSlice';
import { useGetComputersQuery, useCreateComputerMutation, useUpdateComputerMutation, useDeleteComputerMutation } from '../slices/computersApiSlice';
import { useGetReviewsQuery, useDeleteReviewMutation } from '../slices/reviewsApiSlice';
import Loader from '../components/Loader';
import Message from '../components/Message';

const AdminScreen = () => {
  const { userInfo } = useSelector((s) => s.auth);
  const [activeTab, setActiveTab] = useState('overview');
  const [showPcModal, setShowPcModal] = useState(false);
  const [pcForm, setPcForm] = useState({ name: '', type: 'Standard', specs: '', pricePerHour: '', status: 'slobodan' });

  const { data: users, isLoading: loadingUsers } = useGetUsersQuery();
  const { data: products, isLoading: loadingProducts } = useGetProductsQuery({});
  const { data: computers, isLoading: loadingComputers } = useGetComputersQuery();
  const { data: reviews, isLoading: loadingReviews } = useGetReviewsQuery({});

  const [deleteUser] = useDeleteUserMutation();
  const [updateUser] = useUpdateUserMutation();
  const [deleteProduct] = useDeleteProductMutation();
  const [createComputer, { isLoading: creating }] = useCreateComputerMutation();
  const [updateComputer] = useUpdateComputerMutation();
  const [deleteComputer] = useDeleteComputerMutation();
  const [deleteReview] = useDeleteReviewMutation();

  if (!userInfo?.isAdmin) return <Navigate to='/' />;

  const tabs = [
    { key: 'overview', label: 'Pregled', icon: <FaChartBar /> },
    { key: 'users', label: 'Korisnici', icon: <FaUsers /> },
    { key: 'products', label: 'Proizvodi', icon: <FaBox /> },
    { key: 'computers', label: 'Računari', icon: <FaDesktop /> },
    { key: 'reviews', label: 'Recenzije', icon: <FaStar /> },
  ];

  const handleDeleteUser = async (id) => {
    if (!window.confirm('Obrisati korisnika?')) return;
    try { await deleteUser(id).unwrap(); toast.success('Korisnik obrisan!'); }
    catch (err) { toast.error(err?.data?.message || 'Greška'); }
  };

  const handleToggleAdmin = async (user) => {
    try { await updateUser({ _id: user._id, isAdmin: !user.isAdmin }).unwrap(); toast.success('Korisnik ažuriran!'); }
    catch (err) { toast.error(err?.data?.message || 'Greška'); }
  };

  const handleDeleteProduct = async (id) => {
    if (!window.confirm('Obrisati proizvod?')) return;
    try { await deleteProduct(id).unwrap(); toast.success('Proizvod obrisan!'); }
    catch (err) { toast.error(err?.data?.message || 'Greška'); }
  };

  const handleCreateComputer = async (e) => {
    e.preventDefault();
    try {
      await createComputer({ ...pcForm, pricePerHour: Number(pcForm.pricePerHour) }).unwrap();
      toast.success('Računar dodat!');
      setShowPcModal(false);
      setPcForm({ name: '', type: 'Standard', specs: '', pricePerHour: '', status: 'slobodan' });
    } catch (err) { toast.error(err?.data?.message || 'Greška'); }
  };

  const handleToggleComputer = async (pc) => {
    const newStatus = pc.status === 'slobodan' ? 'zauzet' : 'slobodan';
    try { await updateComputer({ id: pc._id, status: newStatus }).unwrap(); toast.success('Status ažuriran!'); }
    catch (err) { toast.error(err?.data?.message || 'Greška'); }
  };

  const handleDeleteComputer = async (id) => {
    if (!window.confirm('Obrisati računar?')) return;
    try { await deleteComputer(id).unwrap(); toast.success('Računar obrisan!'); }
    catch (err) { toast.error(err?.data?.message || 'Greška'); }
  };

  const handleDeleteReview = async (id) => {
    if (!window.confirm('Obrisati recenziju?')) return;
    try { await deleteReview(id).unwrap(); toast.success('Recenzija obrisana!'); }
    catch (err) { toast.error(err?.data?.message || 'Greška'); }
  };

  const freeComputers = (computers || []).filter((c) => c.status === 'slobodan').length;

  return (
    <Container fluid className='py-4 px-4'>
      <p className='text-uppercase small fw-bold mb-1' style={{ color: 'var(--neon)', letterSpacing: '0.2em' }}>Upravljanje</p>
      <h1 className='fw-bold display-5 mb-4'>Admin <span style={{ color: 'var(--neon)' }}>Panel</span></h1>

      <div className='d-flex gap-2 flex-wrap mb-4'>
        {tabs.map((t) => (
          <button key={t.key} onClick={() => setActiveTab(t.key)}
            className='d-flex align-items-center gap-2'
            style={{ background: activeTab === t.key ? 'var(--neon)' : 'rgba(255,255,255,0.05)', border: `1px solid ${activeTab === t.key ? 'var(--neon)' : 'rgba(255,255,255,0.1)'}`, color: activeTab === t.key ? '#000' : 'var(--text-sub)', padding: '8px 18px', borderRadius: 8, cursor: 'pointer', fontWeight: activeTab === t.key ? 700 : 400, transition: 'all 0.2s' }}>
            {t.icon} {t.label}
          </button>
        ))}
      </div>

      {/* OVERVIEW */}
      {activeTab === 'overview' && (
        <>
          <Row className='g-3 mb-4'>
            {[
              { label: 'Korisnici', value: users?.length || 0, icon: <FaUsers />, color: '#60a5fa' },
              { label: 'Proizvodi', value: products?.length || 0, icon: <FaBox />, color: 'var(--neon)' },
              { label: 'Računari', value: computers?.length || 0, icon: <FaDesktop />, color: '#f6a623' },
              { label: 'Recenzije', value: reviews?.length || 0, icon: <FaStar />, color: '#ff6b6b' },
            ].map((s) => (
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
                  <span className='badge p-2' style={{ background: 'rgba(0,255,136,0.1)', color: 'var(--neon)', fontSize: '0.9rem' }}>✅ Slobodni: {freeComputers}</span>
                  <span className='badge p-2 bg-danger' style={{ fontSize: '0.9rem' }}>🔴 Zauzeti: {(computers?.length || 0) - freeComputers}</span>
                </div>
              </div>
            </Col>
            <Col md={6}>
              <div className='card-dark p-4'>
                <h6 className='fw-bold mb-3'>Poslednje recenzije</h6>
                {(reviews || []).slice(0, 3).map((r) => (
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

      {/* USERS */}
      {activeTab === 'users' && (
        loadingUsers ? <Loader /> :
        <div className='card-dark p-0' style={{ overflow: 'hidden' }}>
          <Table className='mb-0' style={{ color: 'var(--text)' }}>
            <thead style={{ background: 'rgba(255,255,255,0.04)' }}>
              <tr>
                <th className='px-4 py-3 text-sub'>Ime</th>
                <th className='px-4 py-3 text-sub'>Email</th>
                <th className='px-4 py-3 text-sub'>Rola</th>
                <th className='px-4 py-3 text-sub'>Akcija</th>
              </tr>
            </thead>
            <tbody>
              {(users || []).map((u) => (
                <tr key={u._id} style={{ borderColor: 'rgba(255,255,255,0.05)' }}>
                  <td className='px-4 py-3'>{u.name}</td>
                  <td className='px-4 py-3 text-sub'>{u.email}</td>
                  <td className='px-4 py-3'>
                    <Badge style={{ background: u.isAdmin ? 'rgba(255,215,0,0.15)' : 'rgba(255,255,255,0.07)', color: u.isAdmin ? '#ffd700' : 'var(--text-sub)', cursor: 'pointer' }}
                      onClick={() => handleToggleAdmin(u)}>
                      {u.isAdmin ? '⚙️ Admin' : '👤 Korisnik'}
                    </Badge>
                  </td>
                  <td className='px-4 py-3'>
                    <button className='btn btn-sm btn-outline-danger' onClick={() => handleDeleteUser(u._id)}><FaTrash /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        </div>
      )}

      {/* PRODUCTS */}
      {activeTab === 'products' && (
        loadingProducts ? <Loader /> :
        <div className='card-dark p-0' style={{ overflow: 'hidden' }}>
          <Table className='mb-0' style={{ color: 'var(--text)' }}>
            <thead style={{ background: 'rgba(255,255,255,0.04)' }}>
              <tr>
                <th className='px-4 py-3 text-sub'>Naziv</th>
                <th className='px-4 py-3 text-sub'>Kategorija</th>
                <th className='px-4 py-3 text-sub'>Cena</th>
                <th className='px-4 py-3 text-sub'>Na stanju</th>
                <th className='px-4 py-3 text-sub'>Akcija</th>
              </tr>
            </thead>
            <tbody>
              {(products || []).map((p) => (
                <tr key={p._id} style={{ borderColor: 'rgba(255,255,255,0.05)' }}>
                  <td className='px-4 py-3'>{p.name}</td>
                  <td className='px-4 py-3'><Badge style={{ background: 'rgba(255,255,255,0.07)', color: 'var(--text-sub)' }}>{p.category}</Badge></td>
                  <td className='px-4 py-3' style={{ color: 'var(--neon)', fontWeight: 700 }}>{Number(p.price).toLocaleString()} RSD</td>
                  <td className='px-4 py-3'><Badge bg={p.countInStock > 0 ? 'success' : 'danger'}>{p.countInStock}</Badge></td>
                  <td className='px-4 py-3'>
                    <button className='btn btn-sm btn-outline-danger' onClick={() => handleDeleteProduct(p._id)}><FaTrash /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        </div>
      )}

      {/* COMPUTERS */}
      {activeTab === 'computers' && (
        loadingComputers ? <Loader /> :
        <>
          <div className='d-flex justify-content-end mb-3'>
            <Button className='btn-neon border-0' onClick={() => setShowPcModal(true)}>
              <FaPlus className='me-2' />Dodaj računar
            </Button>
          </div>
          <Row className='g-3'>
            {(computers || []).map((pc) => (
              <Col key={pc._id} xs={12} sm={6} md={4} lg={3}>
                <div className='card-dark p-3' style={{ borderColor: pc.status === 'slobodan' ? 'rgba(0,255,136,0.25)' : 'rgba(255,50,50,0.25)' }}>
                  <div className='d-flex justify-content-between align-items-center mb-2'>
                    <h6 className='fw-bold mb-0'><FaDesktop className='me-2' />{pc.name}</h6>
                    <Badge bg={pc.status === 'slobodan' ? 'success' : 'danger'}>{pc.status === 'slobodan' ? '🟢' : '🔴'} {pc.status}</Badge>
                  </div>
                  <p className='text-sub small mb-1'>{pc.specs}</p>
                  <p className='small mb-3' style={{ color: pc.type === 'Premium' ? '#a78bfa' : '#60a5fa' }}>{pc.type} · {pc.pricePerHour} RSD/h</p>
                  <div className='d-flex gap-1'>
                    <button className={`btn btn-sm flex-grow-1 ${pc.status === 'slobodan' ? 'btn-outline-danger' : 'btn-outline-success'}`}
                      onClick={() => handleToggleComputer(pc)}>
                      {pc.status === 'slobodan' ? 'Zauzmi' : 'Oslobodi'}
                    </button>
                    <button className='btn btn-sm btn-outline-danger' onClick={() => handleDeleteComputer(pc._id)}><FaTrash /></button>
                  </div>
                </div>
              </Col>
            ))}
          </Row>

          <Modal show={showPcModal} onHide={() => setShowPcModal(false)} centered>
            <Modal.Header closeButton style={{ background: 'var(--bg-card)', borderColor: 'rgba(255,255,255,0.1)' }}>
              <Modal.Title>Dodaj računar</Modal.Title>
            </Modal.Header>
            <Modal.Body style={{ background: 'var(--bg-card)' }}>
              <Form onSubmit={handleCreateComputer}>
                <Form.Group className='mb-3'>
                  <Form.Label className='small fw-semibold'>Naziv (npr. PC-09)</Form.Label>
                  <Form.Control className='form-control-dark' value={pcForm.name} onChange={(e) => setPcForm({ ...pcForm, name: e.target.value })} required />
                </Form.Group>
                <Row className='g-3'>
                  <Col md={6}>
                    <Form.Label className='small fw-semibold'>Tip</Form.Label>
                    <Form.Select className='form-control-dark' value={pcForm.type} onChange={(e) => setPcForm({ ...pcForm, type: e.target.value })}>
                      <option>Premium</option>
                      <option>Standard</option>
                    </Form.Select>
                  </Col>
                  <Col md={6}>
                    <Form.Label className='small fw-semibold'>Cena/sat (RSD)</Form.Label>
                    <Form.Control type='number' className='form-control-dark' value={pcForm.pricePerHour} onChange={(e) => setPcForm({ ...pcForm, pricePerHour: e.target.value })} required />
                  </Col>
                </Row>
                <Form.Group className='mt-3 mb-4'>
                  <Form.Label className='small fw-semibold'>Specifikacije</Form.Label>
                  <Form.Control className='form-control-dark' placeholder='RTX 4090 / i9-13900K / 32GB' value={pcForm.specs} onChange={(e) => setPcForm({ ...pcForm, specs: e.target.value })} />
                </Form.Group>
                <Button type='submit' className='btn-neon border-0 w-100' disabled={creating}>
                  {creating ? 'Dodavanje...' : 'Dodaj računar'}
                </Button>
              </Form>
            </Modal.Body>
          </Modal>
        </>
      )}

      {/* REVIEWS */}
      {activeTab === 'reviews' && (
        loadingReviews ? <Loader /> :
        <div className='card-dark p-0' style={{ overflow: 'hidden' }}>
          <Table className='mb-0' style={{ color: 'var(--text)' }}>
            <thead style={{ background: 'rgba(255,255,255,0.04)' }}>
              <tr>
                <th className='px-4 py-3 text-sub'>Korisnik</th>
                <th className='px-4 py-3 text-sub'>Tip</th>
                <th className='px-4 py-3 text-sub'>Za</th>
                <th className='px-4 py-3 text-sub'>Ocena</th>
                <th className='px-4 py-3 text-sub'>Komentar</th>
                <th className='px-4 py-3 text-sub'>Akcija</th>
              </tr>
            </thead>
            <tbody>
              {(reviews || []).map((r) => (
                <tr key={r._id} style={{ borderColor: 'rgba(255,255,255,0.05)' }}>
                  <td className='px-4 py-3'>{r.userName}</td>
                  <td className='px-4 py-3'><Badge style={{ background: 'rgba(0,207,255,0.1)', color: '#00cfff' }}>{r.type}</Badge></td>
                  <td className='px-4 py-3 text-sub small'>{r.target}</td>
                  <td className='px-4 py-3' style={{ color: '#ffd700' }}>{'★'.repeat(r.rating)}</td>
                  <td className='px-4 py-3 text-sub small' style={{ maxWidth: 200 }}>{r.comment}</td>
                  <td className='px-4 py-3'>
                    <button className='btn btn-sm btn-outline-danger' onClick={() => handleDeleteReview(r._id)}><FaTrash /></button>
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
