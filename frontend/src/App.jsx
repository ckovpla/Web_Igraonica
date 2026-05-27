import { Outlet } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Header from './components/Header';
import Footer from './components/Footer';



const App = () => (
  <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
    <Header />
    <main style={{ flex: 1 }}>
      <Outlet />
    </main>
    <Footer />
    <ToastContainer
      position='bottom-right'
      theme='dark'
      toastStyle={{ background: 'var(--bg-card)', border: '1px solid var(--neon-dim)', color: 'var(--text)' }}
    />
  </div>
);

export default App;
