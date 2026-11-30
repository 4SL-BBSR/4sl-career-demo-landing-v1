import React from 'react';
import ReactDOM from 'react-dom/client';
import { MantineProvider } from '@mantine/core';
import '@mantine/core/styles.css';
import './index.css';
import { theme } from './theme';
import App from './App';
import PaymentProvider from './components/PaymentProvider';

// Version: v2/index.html sets data-variant="v2". The URL is also checked so that
// "/v2" (no trailing slash) — which the dev server answers with the root index.html — still shows v2.
const root = document.getElementById('root');
const isV2Path = /\/v2\/?$/i.test(window.location.pathname);
const variant = root.dataset.variant || (isV2Path ? 'v2' : 'v1');

ReactDOM.createRoot(root).render(
  <React.StrictMode>
    <MantineProvider theme={theme} defaultColorScheme="light">
      <PaymentProvider>
        <App variant={variant} />
      </PaymentProvider>
    </MantineProvider>
  </React.StrictMode>,
);
