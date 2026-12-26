import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import { backendOrigin, publicOrigin } from './services/adminStorage.ts';
import './index.css';

// Keep old shared links working, including campaign parameters and section links.
if (location.origin === backendOrigin && location.hash.toLowerCase() !== '#admin') {
  location.replace(publicOrigin + '/' + location.search + location.hash);
} else {
  createRoot(document.getElementById('root')!).render(<App />);
}
