import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import Features from './components/Features';
import FAQ from './components/FAQ';
import Footer from './components/Footer';
import Download from './components/Download';
import Script from './components/Script';
import GetKey from './components/GetKey';
import ShootingStars from './components/ShootingStars';
import GradientBlobs from './components/GradientBlobs';
import { ThemeProvider } from './context/ThemeContext';

function HomePage() {
  return (
    <>
      <Hero />
      <Features />
      <FAQ />
      <Footer />
    </>
  );
}

const pageVariants = {
  initial: {
    opacity: 0,
    y: 20,
    scale: 0.98,
  },
  in: {
    opacity: 1,
    y: 0,
    scale: 1,
  },
  out: {
    opacity: 0,
    y: -20,
    scale: 1.02,
  }
};

const pageTransition = {
  type: "tween",
  ease: "anticipate",
  duration: 0.6
};

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial="initial"
        animate="in"
        exit="out"
        variants={pageVariants}
        transition={pageTransition}
      >
        <Routes location={location}>
          <Route path="/" element={<HomePage />} />
          <Route path="/download" element={<Download />} />
          <Route path="/script" element={<Script />} />
          <Route path="/get-key" element={<GetKey />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  );
}

function App() {
  return (
    <ThemeProvider>
      <Router>
        <div className="min-h-screen bg-black relative overflow-hidden">
          {/* Animated Background */}
          <GradientBlobs />
          <ShootingStars />
          
          {/* Main Content */}
          <div className="relative z-10">
            <Navigation />
            <AnimatedRoutes />
          </div>
        </div>
      </Router>
    </ThemeProvider>
  );
}

export default App;