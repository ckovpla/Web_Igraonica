import { Spinner } from 'react-bootstrap';

const Loader = () => (
  <div className='d-flex justify-content-center align-items-center py-5'>
    <Spinner
      animation='border'
      role='status'
      style={{ width: 60, height: 60, color: 'var(--neon)', borderWidth: 3 }}
    />
  </div>
);

export default Loader;
