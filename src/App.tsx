import React, { useEffect, useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import AnimatedBackground from './components/AnimatedBackground';
import PageTransition from './components/PageTransition';
import Home from './pages/Home';
import Executor from './pages/Executor';
import Script from './pages/Script';
import Shop from './pages/Shop';
import NotFound from './pages/NotFound';
import GradientBlobs from './components/GradientBlobs';

function App() {
  return (
    <div className="min-h-screen bg-gray-950 text-white overflow-hidden relative">
      <AnimatedBackground />
      <GradientBlobs />
      
      <div className="relative z-10">
        <Navbar />
        <PageTransition>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/executor" element={<Executor />} />
            <Route path="/script" element={<Script />} />
            <Route path="/shop" element={<Shop />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </PageTransition>
        <Footer />
      </div>
    </div>
  );
}

export default App;