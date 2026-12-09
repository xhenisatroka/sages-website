import React, { Suspense } from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { MotionConfig } from 'framer-motion';

import './i18n/index.js';
import './styles/tokens.css';
import './styles/base.css';

import { ThemeProvider } from './hooks/useTheme.jsx';
import { LenisProvider } from './hooks/useLenis.jsx';
import AppRoutes from './routes/AppRoutes.jsx';
import PageLoader from './components/PageLoader.jsx';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <HelmetProvider>
      <BrowserRouter>
        <ThemeProvider>
          {/* "user" makes every Framer animation honour prefers-reduced-motion */}
          <MotionConfig reducedMotion="user">
            <LenisProvider>
              {/* Waits for the first language file to load */}
              <Suspense fallback={<PageLoader full />}>
                <AppRoutes />
              </Suspense>
            </LenisProvider>
          </MotionConfig>
        </ThemeProvider>
      </BrowserRouter>
    </HelmetProvider>
  </React.StrictMode>,
);
