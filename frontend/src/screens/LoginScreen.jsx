import { useState, useEffect } from 'react';
import { Form, Button, Row, Col } from 'react-bootstrap';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'react-toastify';
import { setCredentials } from '../slices/authSlice';

// Mock korisnici za prezentaciju
const MOCK_USERS = [
  { _id: '1', name: 'Admin', email: 'admin@gamezone.rs', password: 'admin123', isAdmin: true, token: 'mock-admin-token' },
  { _id: '2', name: 'Marko Marković', email: 'marko@gmail.com', password: 'marko123', isAdmin: false, token: 'mock-user-token' },
];

const LoginScreen = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { search } = useLocation();
  const redirect = new URLSearchParams(search).get('redirect') || '/';
  const { userInfo } = useSelector(state => state.auth);

  useEffect(() => {
    if (userInfo) navigate(redirect);
  }, [userInfo, redirect, navigate]);

  const submitHandler = async (e) => {
    e.preventDefault();
    setLoading(true);
    await new Promise(r => setTimeout(r, 600)); // simulira API poziv
    const user = MOCK_USERS.find(u => u.email === email && u.password === password);
    if (user) {
      dispatch(setCredentials(user));
      toast.success(`Dobrodošao, ${user.name}!`);
      navigate(redirect);
    } else {
      toast.error('Pogrešan email ili lozinka.');
    }
    setLoading(false);
  };

  return (
    <div className='d-flex align-items-center justify-content-center' style={{ minHeight: '80vh' }}>
      <div style={{ width: '100%', maxWidth: 440 }} className='px-3'>
        <div className='card-dark p-5'>
          <div className='text-center mb-4'>
            <div style={{ fontSize: 48 }}>🔐</div>
            <h2 className='fw-bold mt-2'>Prijava</h2>
            <p className='text-sub small'>Uloguj se u GameZone nalog</p>
          </div>

          {/* Demo kredencijali */}
          <div className='mb-4 p-3' style={{ background: 'rgba(0,255,136,0.05)', border: '1px solid var(--neon-dim)', borderRadius: 10 }}>
            <p className='small fw-bold mb-2' style={{ color: 'var(--neon)' }}>Demo kredencijali:</p>
            <div className='d-flex gap-3'>
              <div>
                <p className='small mb-0 text-sub'>👤 Korisnik</p>
                <p className='small mb-0'>marko@gmail.com / marko123</p>
              </div>
              <div>
                <p className='small mb-0 text-sub'>⚙️ Admin</p>
                <p className='small mb-0'>admin@gamezone.rs / admin123</p>
              </div>
            </div>
          </div>

          <Form onSubmit={submitHandler}>
            <Form.Group className='mb-3'>
              <Form.Label className='small fw-semibold'>Email adresa</Form.Label>
              <Form.Control className='form-control-dark' type='email' placeholder='tvoj@email.com'
                value={email} onChange={e => setEmail(e.target.value)} required />
            </Form.Group>
            <Form.Group className='mb-4'>
              <Form.Label className='small fw-semibold'>Lozinka</Form.Label>
              <Form.Control className='form-control-dark' type='password' placeholder='••••••••'
                value={password} onChange={e => setPassword(e.target.value)} required />
            </Form.Group>
            <Button type='submit' className='btn-neon border-0 w-100 py-2' disabled={loading}>
              {loading ? 'Prijavljivanje...' : 'Prijavi se →'}
            </Button>
          </Form>

          <Row className='mt-4 text-center'>
            <Col>
              <span className='text-sub small'>Nemaš nalog? </span>
              <Link to='/register' style={{ color: 'var(--neon)', fontSize: '0.9rem' }}>Registruj se</Link>
            </Col>
          </Row>
        </div>
      </div>
    </div>
  );
};

export default LoginScreen;
