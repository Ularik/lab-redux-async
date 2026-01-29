import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.tsx';
import { BrowserRouter } from "react-router";
import { ToastContainer } from "react-toastify";
import CssBaseline from "@mui/material/CssBaseline";
import { store } from "./app/store";
import { Provider } from "react-redux";


createRoot(document.getElementById("root")!).render(
  <BrowserRouter>
    <ToastContainer />
    <Provider store={store}>
      <App />
    </Provider>
    <CssBaseline />
  </BrowserRouter>,
);
