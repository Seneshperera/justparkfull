import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter, useNavigate, useLocation } from 'react-router-dom';
import { useEffect } from 'react';

const TokenHandler = ({ children }) => {
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const token = params.get('token');
    if (token) {
      localStorage.setItem('token', token);
      // Remove token from URL after storing
      const cleanUrl = window.location.origin + window.location.pathname;
      window.history.replaceState({}, document.title, cleanUrl);
      // Redirect to dashboard or appropriate page
      navigate('/dashboard');
    }
  }, [location, navigate]);

  return children;
};

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <TokenHandler>
        <App />
      </TokenHandler>
    </BrowserRouter>
  </StrictMode>,
)
