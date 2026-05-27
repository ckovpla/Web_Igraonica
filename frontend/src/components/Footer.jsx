// Footer.jsx
import { Container, Row, Col } from 'react-bootstrap';

const Footer = () => {
  const year = new Date().getFullYear();
  return (
    <footer style={{ background: 'var(--bg-nav)', borderTop: '1px solid var(--neon-dim)' }}>
      <Container className='py-4'>
        <Row className='align-items-center'>
          <Col md={4}>
            <span className='fw-bold'><span style={{ color: 'var(--neon)' }}>GAME</span>ZONE</span>
            <p className='text-muted small mb-0'>Vaš ultimativni gaming centar.</p>
          </Col>
          <Col md={4} className='text-center'>
            <p className='text-muted small mb-0'>© {year} GameZone. Sva prava zadržana.</p>
          </Col>
          <Col md={4} className='text-md-end'>
            <p className='small mb-0' style={{ color: 'var(--neon-dim)' }}>IT39/2024 · Novi Sad</p>
          </Col>
        </Row>
      </Container>
    </footer>
  );
};

export default Footer;
