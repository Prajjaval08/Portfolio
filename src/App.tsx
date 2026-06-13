import React from 'react'
import { Routes, Route, Link, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import Home from './pages/Home'
import Projects from './pages/Projects'
import About from './pages/About'
import Contact from './pages/Contact'
import { Home as HomeIcon, Code, User, Mail } from 'lucide-react'

export default function App() {
  const location = useLocation()

  const pageTransition = {
    initial: { opacity: 0, y: 8 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -6 },
    transition: { duration: 0.28 }
  }

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 font-sans">
      <header className="p-6 border-b border-gray-800">
        <nav className="max-w-5xl mx-auto flex gap-6 items-center">
          <Link to="/" className="flex items-center gap-2 text-lg font-medium"><HomeIcon size={18} />Home</Link>
          <Link to="/projects" className="flex items-center gap-2 text-lg"><Code size={18} />Projects</Link>
          <Link to="/about" className="flex items-center gap-2 text-lg"><User size={18} />About</Link>
          <Link to="/contact" className="ml-auto flex items-center gap-2 text-lg"><Mail size={18} />Contact</Link>
        </nav>
      </header>
      <main className="max-w-5xl mx-auto p-6">
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<motion.div {...pageTransition}><Home /></motion.div>} />
            <Route path="/projects" element={<motion.div {...pageTransition}><Projects /></motion.div>} />
            <Route path="/about" element={<motion.div {...pageTransition}><About /></motion.div>} />
            <Route path="/contact" element={<motion.div {...pageTransition}><Contact /></motion.div>} />
          </Routes>
        </AnimatePresence>
      </main>
    </div>
  )
}
