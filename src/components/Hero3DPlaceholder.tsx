import React from 'react'
import { motion } from 'framer-motion'

export default function Hero3DPlaceholder() {
  return (
    <motion.div className="w-full h-72 bg-gradient-to-br from-gray-800 to-black rounded-lg flex items-center justify-center"
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, y: [-6, 0, -6] }}
      transition={{ duration: 4, repeat: Infinity, repeatType: 'loop' }}
    >
      <div className="text-gray-500">3D / Particles placeholder (React Three Fiber)</div>
    </motion.div>
  )
}
