import React from 'react';
import ReactDOM from 'react-dom/client';
import { MantineProvider } from '@mantine/core';
import '@mantine/core/styles.css';
import './index.css';
import { theme } from './theme';
import App from './App';
import PaymentProvider from './components/PaymentProvider';
import SuccessPage from './pages/SuccessPage';
import PolicyPage from './pages/PolicyPage';
import { POLICY_SLUGS } from './data/policies';

// Simple routing by URL path. The web server must serve index.html for these paths
// (the Vite dev server does this automatically).
//   /success            → thank-you page (payment provider returns here)
//   /privacy-policy, /terms-conditions, /refund-policy → policy pages
//   anything else       → landing page
function Page() {
  const path = window.location.pathname.replace(/\/+$/, '').toLowerCase() || '/';
  const slug = path.slice(1);

  if (slug === 'success') return <SuccessPage />;
  if (POLICY_SLUGS.includes(slug)) return <PolicyPage slug={slug} />;
  return (
    <PaymentProvider>
      <App />
    </PaymentProvider>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <MantineProvider theme={theme} defaultColorScheme="light">
      <Page />
    </MantineProvider>
  </React.StrictMode>,
);
