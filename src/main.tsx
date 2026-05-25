import React from 'react';
import ReactDOM from 'react-dom/client';
import { AppRouter } from './app/router';
import { AppProviders } from './app/providers/AppProviders';
import './index.css';

ReactDOM.createRoot(document.getElementById('root') as HTMLElement).render(
  <React.StrictMode>
    <AppProviders>
      <AppRouter />
    </AppProviders>
  </React.StrictMode>
);
