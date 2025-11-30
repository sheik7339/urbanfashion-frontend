import React from 'react';
import { BrowserRouter as Router, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Routes from './routes/Routes';
import { Toaster } from 'react-hot-toast';
import ScrollToTop from './components/ScrollToTop';

function Layout() {
  const location = useLocation();
  const isHome = location.pathname === '/';

  return (
    <div className="flex flex-col min-h-screen bg-secondary text-primary font-body">
      <Navbar />
      <main className={`flex-grow ${isHome ? '' : 'pt-24'}`}>
        <Routes />
      </main>
      <Footer />
      <Toaster 
        position="bottom-center"
        toastOptions={{
          style: {
            background: '#121212',
            color: '#fff',
            border: '1px solid #333',
            padding: '16px',
            borderRadius: '0px',
          },
          success: {
            iconTheme: {
              primary: '#D4AF37',
              secondary: '#fff',
            },
            style: {
              border: '1px solid #D4AF37', // Gold border for success
            }
          },
          error: {
            iconTheme: {
              primary: '#ff4b4b',
              secondary: '#fff',
            },
            style: {
              border: '1px solid #ff4b4b',
            }
          }
        }}
      />
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <Layout />
    </Router>
  );
}
