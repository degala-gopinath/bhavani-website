import {createRoot, hydrateRoot} from 'react-dom/client';
import {BrowserRouter} from 'react-router-dom';
import App from './App.jsx';
import './styles/fonts.js';
import './styles/index.css';
import './styles/motion.css';
import './styles/theme.css';
import './styles/enhance.css';

const router = {v7_startTransition: true, v7_relativeSplatPath: true};
const root = document.getElementById('root');
const app = <BrowserRouter future={router}><App/></BrowserRouter>;

// Built pages are pre-rendered HTML (good for SEO) → hydrate them when the HTML belongs to this URL.
// In `npm run dev`, or if a host served the wrong file, render from scratch instead.
const prerendered = root.dataset.prerendered;
const here = window.location.pathname.replace(/\/+$/, '') || '/';
if (root.firstElementChild && (prerendered === here || prerendered === '/404')) hydrateRoot(root, app);
else { root.textContent = ''; createRoot(root).render(app); }
