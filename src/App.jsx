import { useState, useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import { Provider } from 'react-redux'
import { BrowserRouter, Routes, Route } from 'react-router'
import NoEncontrado from './components/NoEncontrado'
import Login from './components/Login'
import Registro from './components/Registro'
import ProtectedRoute from './components/ProtectedRoute'
import Dashboard from './components/Dashboard'
import store from "./store/store.js"
import './App.css'
import { ToastContainer, Slide } from 'react-toastify'


function App() {

  return (
    <>
      <Provider store={store}>
        <BrowserRouter>
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/registro" element={<Registro />} />
            <Route element={<ProtectedRoute />}>
              <Route path="/dashboard" element={<Dashboard />} />
            </Route>
            <Route path="*" element={<NoEncontrado />} />
          </Routes>
        </BrowserRouter>
        <ToastContainer
          position="bottom-left"
          autoClose={5000}
          hideProgressBar
          newestOnTop={false}
          closeOnClick
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover={false}
          theme="colored"
          transition={Slide}
        />
      </Provider>

    </>
  )
}

export default App
