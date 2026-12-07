import { createRoot } from 'react-dom/client';
import App from './App';
import { initializeAuth } from './lib/auth';
import '@fontsource-variable/onest';
import './styles.css';

// Synchronous initialization prevents the auth form flashing for a saved key.
const initialAuth = initializeAuth(window.localStorage);

createRoot(document.getElementById('root')!).render(<App initialAuth={initialAuth} />);
