import React from "react";
import { useState, useEffect } from 'react'
import { HashRouter as Router, Routes, Route, Navigate  } from "react-router-dom";
import Sidebar from "./Components/Sidebar"
import Header from "./Components/Header";
import Inicio from "./Pages/Inicio";
import Productos from "./Pages/Productos";

const App = () => {

  const [sidebarOpen, setSidebarOpen] = useState(true);

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen); // Cambiar el estado del sidebar
  };

  return (
    <Router>
    <div className="flex h-screen">
      <Sidebar sidebarOpen={sidebarOpen}/>
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header toggleSidebar={toggleSidebar}/>
        <div className="flex-1 overflow-hidden bg-gray-100 p-4 overflow-y-scroll">
          <Routes>
            <Route index element={<Navigate to="/Inicio" replace />} />
            <Route path="/Inicio" element={<Inicio />} />
            <Route path="/Productos" element={<Productos />} />
            {/* <Route path="/productos" element={<Productos />} />
            <Route path="/contacto" element={<Contacto />} /> */}
          </Routes>
        </div>
      </div>
    </div>
  </Router>
  );
};

export default App;
