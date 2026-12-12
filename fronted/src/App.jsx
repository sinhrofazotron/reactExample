//import { useState } from 'react'
import { Routes, Route} from 'react-router-dom';
import './App.css'
//import { getToken, getRole } from '../api.js';
import Home from './pages/Home.jsx';
import Header from './components/Header.jsx';

function App() {

 /**  function Private ({children}) {
    return getToken() ? children : <Navigate to="/login"/>
  }
  function AdminOnly ({children}) {
    return getToken() && getRole() === 'admin' ? children : <Navigate to="/"/>
  }*/

  return (
    <>
    <Header/>
     <Routes>
      <Route path='/' element={<Home/>}/>
     </Routes>
    </>
  )
}

export default App
