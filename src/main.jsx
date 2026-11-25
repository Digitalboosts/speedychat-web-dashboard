import { Provider } from 'react-redux';
import ReactDOM from 'react-dom/client';
import { Suspense, StrictMode } from 'react';
import { BrowserRouter } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { PersistGate } from 'redux-persist/integration/react';

import App from './app';
import { CONFIG } from './config-global';
import { store, persistor } from './redux/store';
import { logger } from './utils/logger';

// Using the environment variable
const apiUrl = import.meta.env.VITE_API_BASE_URL;
const WEBSOCKET_API = import.meta.env.VITE_WEBSOCKET_API;
// logger.log("apiUrl:", apiUrl);
// logger.log("WEBSOCKET_API:", WEBSOCKET_API);

// ----------------------------------------------------------------------

const root = ReactDOM.createRoot(document.getElementById('root'));

root.render(
  // <StrictMode>
    <HelmetProvider>
      <BrowserRouter basename={CONFIG.site.basePath}>
        <Suspense>
          <Provider store={store}>
            <PersistGate loading={null} persistor={persistor}>
              <App />
            </PersistGate>
          </Provider>
        </Suspense>
      </BrowserRouter>
    </HelmetProvider>
  // </StrictMode>
);
