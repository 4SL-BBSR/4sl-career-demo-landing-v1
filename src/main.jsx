import React from 'react';
import ReactDOM from 'react-dom/client';
import { MantineProvider } from '@mantine/core';
import '@mantine/core/styles.css';
import './index.css';
import { theme } from './theme';
import App from './App';
import PaymentProvider from './components/PaymentProvider';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <MantineProvider theme={theme} defaultColorScheme="light">
      <PaymentProvider>
        <App />
      </PaymentProvider>
    </MantineProvider>
  </React.StrictMode>,
);
