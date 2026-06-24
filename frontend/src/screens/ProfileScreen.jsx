import { useState, useEffect } from 'react';
import { Form, Button, Row, Col } from 'react-bootstrap';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { logout, setCredentials } from '../slices/authSlice';
import { clearCartItems } from '../slices/cartSlice';
import { useGetProfileQuery, useUpdateProfileMutation, useDeleteProfileMutation } from '../slices/usersApiSlice';
import Loader from '../components/Loader';

const ProfileScreen = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { userInfo } = useSelector((s) => s.auth);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [editing, setEditing] = useState(false);
  const [showDelete, setShowDelete] = useState(false);

  const { data: profile, isLoading } = useGetProfileQuery();
  const [updateProfile, { isLoading: updating }] = useUpdateProfileMutation();
  const [deleteProfile, { isLoading: deleting }] = useDeleteProfileMutation();

  useEffect(() => {
    if (profile) { setName(profile.name); setEmail(profile.email); }
  }, [profile]);

  const updateHandler = async (e) => {
    e.preventDefault();
    if (password && password !== confirmPassword) { toast.error('Lozinke se ne poklapaju!'); return; }
    try {
      const res = await updateProfile({ name, email, password: password || undefined }).unwrap();
      dispatch(setCredentials(res));
      toast.success('Profil ažuriran!');
      setEditing(false); setPassword(''); setConfirmPassword('');
    } catch (err) {
      toast.error(err?.data?.message || 'Greška pri ažuriranju');
    }
  };

  const deleteHandler = async () => {
    try {
      await deleteProfile().unwrap();
      dispatch(logout()); dispatch(clearCartItems());
      toast.success('Nalog obrisan.');
      navigate('/');
    } catch (err) {
      toast.error(err?.data?.message || 'Greška pri brisanju');
    }
  };

  if (isLoading) return <Loader />;

  return (
    <div style={{ minHeight: '80vh' }} className='py-5'>
      <div style={{ maxWidth: 700, margin: '0 auto' }} className='px-3'>
        <p className='text-uppercase small fw-bold mb-1' style={{ color: 'var(--neon)', letterSpacing: '0.2em' }}>Nalog</p>
        <h1 className='fw-bold display-5 mb-4'>Moj <span style={{ color: 'var(--neon)' }}>profil</span></h1>
        <Row className='g-4'>
          <Col md={4}>
            <div className='card-dark text-center p-4'>
              <div style={{ width: 80, height: 80, borderRadius: '50%', background: 'linear-gradient(135deg, var(--neon), #00cfff)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 32, fontWeight: 900, color: '#000', margin: '0 auto 16px' }}>
                {userInfo?.name?.charAt(0).toUpperCase()}
              </div>
              <h5 className='fw-bold mb-1'>{userInfo?.name}</h5>
              <p className='text-sub small mb-2'>{userInfo?.email}</p>
              <span className='badge' style={{ background: userInfo?.isAdmin ? 'rgba(255,215,0,0.15)' : 'rgba(0,255,136,0.1)', color: userInfo?.isAdmin ? '#ffd700' : 'var(--neon)', border: `1px solid ${userInfo?.isAdmin ? '#ffd70044' : 'var(--neon-dim)'}` }}>
                {userInfo?.isAdmin ? '⚙️ Administrator' : '🎮 Član'}
              </span>
            </div>
          </Col>
          <Col md={8}>
            <div className='card-dark p-4'>
              <div className='d-flex justify-content-between align-items-center mb-4'>
                <h5 className='fw-bold mb-0'>Podaci naloga</h5>
                {!editing && <button className='btn btn-sm btn-outline-secondary' onClick={() => setEditing(true)}>✏️ Izmeni</button>}
              </div>
              <Form onSubmit={updateHandler}>
                <Form.Group className='mb-3'>
                  <Form.Label className='small fw-semibold'>Ime i prezime</Form.Label>
                  <Form.Control className='form-control-dark' value={name} onChange={(e) => setName(e.target.value)} disabled={!editing} />
                </Form.Group>
                <Form.Group className='mb-3'>
                  <Form.Label className='small fw-semibold'>Email</Form.Label>
                  <Form.Control className='form-control-dark' type='email' value={email} onChange={(e) => setEmail(e.target.value)} disabled={!editing} />
                </Form.Group>
                {editing && (
                  <>
                    <Form.Group className='mb-3'>
                      <Form.Label className='small fw-semibold'>Nova lozinka <span className='text-sub'>(opciono)</span></Form.Label>
                      <Form.Control className='form-control-dark' type='password' placeholder='••••••••' value={password} onChange={(e) => setPassword(e.target.value)} />
                    </Form.Group>
                    <Form.Group className='mb-4'>
                      <Form.Label className='small fw-semibold'>Potvrdi lozinku</Form.Label>
                      <Form.Control className='form-control-dark' type='password' placeholder='••••••••' value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} />
                    </Form.Group>
                    <div className='d-flex gap-2'>
                      <Button type='submit' className='btn-neon border-0' disabled={updating}>{updating ? 'Čuvanje...' : 'Sačuvaj'}</Button>
                      <Button variant='outline-secondary' onClick={() => setEditing(false)}>Otkaži</Button>
                    </div>
                  </>
                )}
              </Form>
              <hr style={{ borderColor: 'rgba(255,255,255,0.08)', marginTop: 24 }} />
              <p className='small fw-bold text-danger mb-2'>⚠️ Opasna zona</p>
              {!showDelete ? (
                <button className='btn btn-sm btn-outline-danger' onClick={() => setShowDelete(true)}>Obriši nalog</button>
              ) : (
                <div className='p-3' style={{ background: 'rgba(255,0,0,0.05)', border: '1px solid rgba(255,0,0,0.2)', borderRadius: 8 }}>
                  <p className='small text-danger mb-3'>Da li si siguran? Ova akcija je nepovratna!</p>
                  <div className='d-flex gap-2'>
                    <Button variant='danger' size='sm' onClick={deleteHandler} disabled={deleting}>{deleting ? 'Brisanje...' : 'Da, obriši'}</Button>
                    <Button variant='outline-secondary' size='sm' onClick={() => setShowDelete(false)}>Otkaži</Button>
                  </div>
                </div>
              )}
            </div>
          </Col>
        </Row>
      </div>
    </div>
  );
};

export default ProfileScreen;
