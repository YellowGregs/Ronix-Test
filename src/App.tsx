import React from 'react';
// import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { HashRouter as Router, Routes, Route, useLocation } from 'react-router-dom'; // this should work i hope so
import { AnimatePresence, motion } from 'framer-motion';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import Features from './components/Features';
import FAQ from './components/FAQ';
import Footer from './components/Footer';
import Download from './components/Download';
import Script from './components/Script';
import GetKey from './components/GetKey';
import Premium from './components/Premium';
import Contributors from './components/Developers';
import ShootingStars from './components/ShootingStars';
import GradientBlobs from './components/GradientBlobs';
import BackgroundMusic from './components/BackgroundMusic';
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
    y: 30,
    scale: 0.95,
  },
  in: {
    opacity: 1,
    y: 0,
    scale: 1,
  },
  out: {
    opacity: 0,
    y: -30,
    scale: 1.05,
  }
};

const pageTransition = {
  type: "tween",
  ease: [0.25, 0.46, 0.45, 0.94],
  duration: 0.8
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
        className="will-change-transform"
      >
        <Routes location={location}>
          <Route path="/" element={<HomePage />} />
          <Route path="/download" element={<Download />} />
          <Route path="/script" element={<Script />} />
          <Route path="/get-key" element={<GetKey />} />
          <Route path="/premium" element={<Premium />} />
          <Route path="/contribution" element={<Contributors />} />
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
          <GradientBlobs />
          <ShootingStars />
          
          <div className="relative z-10">
            <Navigation />
            <AnimatedRoutes />
{/*             <BackgroundMusic /> */}
          </div>
        </div>
      </Router>
    </ThemeProvider>
  );
}

export default App;
