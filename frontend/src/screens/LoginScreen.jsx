import { useState, useEffect } from 'react';
import { Form, Button, Row, Col } from 'react-bootstrap';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'react-toastify';
import { useLoginMutation } from '../slices/usersApiSlice';
import { setCredentials } from '../slices/authSlice';

const LoginScreen = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { search } = useLocation();
  const redirect = new URLSearchParams(search).get('redirect') || '/';
  const { userInfo } = useSelector((s) => s.auth);
  const [login, { isLoading }] = useLoginMutation();

  useEffect(() => { if (userInfo) navigate(redirect); }, [userInfo, redirect, navigate]);

  const submitHandler = async (e) => {
    e.preventDefault();
    try {
      const res = await login({ email, password }).unwrap();
      dispatch(setCredentials(res));
      navigate(redirect);
    } catch (err) {
      toast.error(err?.data?.message || 'Greška pri prijavi');
    }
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
          <Form onSubmit={submitHandler}>
            <Form.Group className='mb-3'>
              <Form.Label className='small fw-semibold'>Email adresa</Form.Label>
              <Form.Control className='form-control-dark' type='email' placeholder='tvoj@email.com'
                value={email} onChange={(e) => setEmail(e.target.value)} required />
            </Form.Group>
            <Form.Group className='mb-4'>
              <Form.Label className='small fw-semibold'>Lozinka</Form.Label>
              <Form.Control className='form-control-dark' type='password' placeholder='••••••••'
                value={password} onChange={(e) => setPassword(e.target.value)} required />
            </Form.Group>
            <Button type='submit' className='btn-neon border-0 w-100 py-2' disabled={isLoading}>
              {isLoading ? 'Prijavljivanje...' : 'Prijavi se →'}
            </Button>
          </Form>
          <Row className='mt-4 text-center'>
            <Col>
              <span className='text-sub small'>Nemaš nalog? </span>
              <Link to='/register' style={{ color: 'var(--neon)' }}>Registruj se</Link>
            </Col>
          </Row>
        </div>
      </div>
    </div>
  );
};

export default LoginScreen;
