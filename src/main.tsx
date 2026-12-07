import '@fontsource-variable/archivo';
import '@fontsource-variable/inter';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import './index.css';

const root = document.getElementById('root');
if (!root) {
  throw new Error('Elemento #root não encontrado — o index.html está incompleto.');
}

createRoot(root).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
