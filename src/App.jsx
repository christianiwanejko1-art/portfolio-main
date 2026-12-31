import { useState } from 'react'
import './App.css'
import Home from './pages/Home';
import Projects from "./pages/Projects";
import { Routes, Route, Navigate} from "react-router-dom";

function App() {

  return (
    <Routes>
      <Route path="/" element={<Home></Home>} />
      <Route path="/projects/:id" element={<Projects></Projects>} />
      <Route path="/Projects" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default App
