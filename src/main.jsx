import React from 'react';
import ReactDOM from 'react-dom/client';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import App from './App.jsx';
import './index.css';

gsap.registerPlugin(ScrollTrigger);

const saved = localStorage.getItem('isg-theme');
if (saved === 'light') document.documentElement.classList.add('light');

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
