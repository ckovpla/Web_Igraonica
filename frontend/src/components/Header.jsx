import { useState, useEffect } from 'react';
import { Navbar, Nav, Container, Badge, NavDropdown } from 'react-bootstrap';
import { LinkContainer } from 'react-router-bootstrap';
import { FaShoppingCart, FaUser, FaCrown } from 'react-icons/fa';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { useLogoutMutation } from '../slices/usersApiSlice';
import { logout } from '../slices/authSlice';
import { clearCartItems } from '../slices/cartSlice';

const LiveClock = () => {
  const [time, setTime] = useState(new Date());
  useEffect(() => {
    const t = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(t);
  }, []);
  const pad = (n) => String(n).padStart(2, '0');
  return (
    <div className='d-none d-lg-flex flex-column align-items-end me-3' style={{ lineHeight: 1.2 }}>
      <span style={{ color: 'var(--neon)', fontWeight: 700, fontSize: '1rem', letterSpacing: '0.1em', fontFamily: 'monospace' }}>
        {pad(time.getHours())}:{pad(time.getMinutes())}:{pad(time.getSeconds())}
      </span>
      <span className='text-sub' style={{ fontSize: '0.65rem' }}>
        {time.toLocaleDateString('sr-RS', { day: '2-digit', month: '2-digit', year: 'numeric' })}
      </span>
    </div>
  );
};

const Header = () => {
  const { cartItems } = useSelector((s) => s.cart);
  const { userInfo } = useSelector((s) => s.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [logoutApiCall] = useLogoutMutation();

  const logoutHandler = async () => {
    try { await logoutApiCall().unwrap(); } catch (err) { console.error(err); }
    dispatch(logout());
    dispatch(clearCartItems());
    navigate('/login');
  };

  return (
    <header>
      <Navbar expand='lg' collapseOnSelect style={{ background: 'var(--bg-nav)', borderBottom: '1px solid var(--neon-dim)' }} variant='dark'>
        <Container>
          <LinkContainer to='/'>
            <Navbar.Brand className='d-flex align-items-center gap-2 fw-bold'>
              <span style={{ color: 'var(--neon)', fontSize: '1.4rem' }}>🎮</span>
              <span><span style={{ color: 'var(--neon)' }}>GAME</span>ZONE</span>
            </Navbar.Brand>
          </LinkContainer>

          <Navbar.Toggle aria-controls='main-navbar' style={{ borderColor: 'var(--neon-dim)' }} />
          <Navbar.Collapse id='main-navbar'>
            <Nav className='me-auto gap-1'>
              <LinkContainer to='/'><Nav.Link className='nav-link-custom'>Početna</Nav.Link></LinkContainer>
              <LinkContainer to='/shop'><Nav.Link className='nav-link-custom'>Oprema</Nav.Link></LinkContainer>
              <LinkContainer to='/computers'><Nav.Link className='nav-link-custom'>Računari</Nav.Link></LinkContainer>
              <LinkContainer to='/booking'><Nav.Link className='nav-link-custom'>Rezervacija</Nav.Link></LinkContainer>
              <LinkContainer to='/games'><Nav.Link className='nav-link-custom'>Igrice</Nav.Link></LinkContainer>
              <LinkContainer to='/reviews'><Nav.Link className='nav-link-custom'>Recenzije</Nav.Link></LinkContainer>
            </Nav>

            <Nav className='align-items-lg-center gap-2'>
              <LiveClock />

              <LinkContainer to='/cart'>
                <Nav.Link className='nav-link-custom d-flex align-items-center gap-1'>
                  <FaShoppingCart /> Korpa
                  {cartItems.length > 0 && (
                    <Badge pill style={{ background: 'var(--neon)', color: '#000', marginLeft: 4 }}>
                      {cartItems.reduce((a, c) => a + c.qty, 0)}
                    </Badge>
                  )}
                </Nav.Link>
              </LinkContainer>

              {userInfo?.isAdmin && (
                <LinkContainer to='/admin'>
                  <Nav.Link className='d-flex align-items-center gap-1' style={{ color: '#ffd700' }}>
                    <FaCrown /> Admin
                  </Nav.Link>
                </LinkContainer>
              )}

              {userInfo ? (
                <NavDropdown
                  title={<span className='d-flex align-items-center gap-1'><FaUser /> {userInfo.name}</span>}
                  id='user-dropdown' align='end' menuVariant='dark'>
                  <LinkContainer to='/profile'><NavDropdown.Item>Moj profil</NavDropdown.Item></LinkContainer>
                  <LinkContainer to='/booking'><NavDropdown.Item>Moje rezervacije</NavDropdown.Item></LinkContainer>
                  <NavDropdown.Divider />
                  <NavDropdown.Item onClick={logoutHandler}>Odjavi se</NavDropdown.Item>
                </NavDropdown>
              ) : (
                <LinkContainer to='/login'>
                  <Nav.Link className='btn btn-neon btn-sm px-3'>
                    <FaUser className='me-1' /> Prijavi se
                  </Nav.Link>
                </LinkContainer>
              )}
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>
    </header>
  );
};

export default Header;
