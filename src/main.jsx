import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom' // react-router-dom - chuyen huong trang
import { Provider } from 'react-redux' //  react-redux
import { store } from "./store/store";
import './index.css'
import App from './App.jsx'
// theem bootstrap
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
// them icon bootstrap
import "bootstrap-icons/font/bootstrap-icons.css";

import './index.css' 

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </Provider>
  </StrictMode>,  
)
