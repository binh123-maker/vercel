import React from 'react';
import './index.css';

// Importing components (to be implemented)
import App from './App.jsx';

// Let's modify main.jsx to ensure it wraps App correctly.
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
