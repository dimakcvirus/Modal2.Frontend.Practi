import { BrowserRouter } from 'react-router-dom';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import Blog from './Blog.jsx';
import './assets/fontawesome-free/css/all.css';
createRoot(document.getElementById('root')).render(
    <StrictMode>
        <BrowserRouter>
            <Blog />
        </BrowserRouter>
    </StrictMode>,
);
