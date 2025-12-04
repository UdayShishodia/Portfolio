import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import FadeContent from './components/FadeContent.jsx'

import './css/index.css';

import App from './App.jsx';

createRoot(document.getElementById('root')).render(
    <FadeContent blur={true} duration={1.5} ease='power2.out' initialOpacity={0}>

  <StrictMode>
    <App />
  </StrictMode>
  </FadeContent>
)
