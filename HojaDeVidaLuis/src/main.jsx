import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import { ModalProvider } from './Pages/Cliente/Context/index/Header/ModalProvider.jsx';
import { BrowserRouter } from 'react-router-dom';
import Modal from 'react-modal';
Modal.setAppElement('#root'); // Evita advertencias de accesibilidad

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <StrictMode>
      <ModalProvider>
        <App />
      </ModalProvider>

    </StrictMode>
  </BrowserRouter>

)
