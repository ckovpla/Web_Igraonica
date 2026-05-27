import { useState, useEffect } from 'react';
import { Form, Button, Row, Col } from 'react-bootstrap';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'react-toastify';
import { setCredentials } from '../slices/authSlice';

const RegisterScreen = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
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
    if (password !== confirmPassword) { toast.error('Lozinke se ne poklapaju!'); return; }
    if (password.length < 6) { toast.error('Lozinka mora imati najmanje 6 karaktera.'); return; }
    setLoading(true);
    await new Promise(r => setTimeout(r, 700));
    const newUser = { _id: Date.now().toString(), name, email, isAdmin: false, token: 'mock-token-' + Date.now() };
    dispatch(setCredentials(newUser));
    toast.success(`Dobrodošao, ${name}! Nalog je kreiran.`);
    navigate(redirect);
    setLoading(false);
  };

  return (
    <div className='d-flex align-items-center justify-content-center' style={{ minHeight: '80vh' }}>
      <div style={{ width: '100%', maxWidth: 440 }} className='px-3'>
        <div className='card-dark p-5'>
          <div className='text-center mb-4'>
            <div style={{ fontSize: 48 }}>🎮</div>
            <h2 className='fw-bold mt-2'>Registracija</h2>
            <p className='text-sub small'>Postani član GameZone zajednice</p>
          </div>

          <Form onSubmit={submitHandler}>
            <Form.Group className='mb-3'>
              <Form.Label className='small fw-semibold'>Ime i prezime</Form.Label>
              <Form.Control className='form-control-dark' type='text' placeholder='Marko Marković'
                value={name} onChange={e => setName(e.target.value)} required />
            </Form.Group>
            <Form.Group className='mb-3'>
              <Form.Label className='small fw-semibold'>Email adresa</Form.Label>
              <Form.Control className='form-control-dark' type='email' placeholder='tvoj@email.com'
                value={email} onChange={e => setEmail(e.target.value)} required />
            </Form.Group>
            <Form.Group className='mb-3'>
              <Form.Label className='small fw-semibold'>Lozinka</Form.Label>
              <Form.Control className='form-control-dark' type='password' placeholder='Min. 6 karaktera'
                value={password} onChange={e => setPassword(e.target.value)} required />
            </Form.Group>
            <Form.Group className='mb-4'>
              <Form.Label className='small fw-semibold'>Potvrdi lozinku</Form.Label>
              <Form.Control className='form-control-dark' type='password' placeholder='Ponovi lozinku'
                value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)} required />
            </Form.Group>
            <Button type='submit' className='btn-neon border-0 w-100 py-2' disabled={loading}>
              {loading ? 'Kreiranje naloga...' : 'Registruj se →'}
            </Button>
          </Form>

          <Row className='mt-4 text-center'>
            <Col>
              <span className='text-sub small'>Već imaš nalog? </span>
              <Link to='/login' style={{ color: 'var(--neon)', fontSize: '0.9rem' }}>Prijavi se</Link>
            </Col>
          </Row>
        </div>
      </div>
    </div>
  );
};

export default RegisterScreen;
