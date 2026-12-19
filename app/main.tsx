import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './globals.css';
import Page from './page';

const root = document.getElementById('root');

if (!root) {
  throw new Error('The application root element is missing.');
}

createRoot(root).render(
  <StrictMode>
    <Page />
  </StrictMode>
);
