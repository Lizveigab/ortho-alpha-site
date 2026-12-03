import './preview-refresh.js';
import '../../assets/oa-tracking.js';
import React from 'react';
import {createRoot, hydrateRoot} from 'react-dom/client';
import {App} from './reference.jsx';
import {currentRoute} from './routing.js';

const root = document.getElementById('root');
const app = <App initialRoute={currentRoute()}/>;
if (root.hasChildNodes()) {
  hydrateRoot(root, app);
} else {
  createRoot(root).render(app);
}
