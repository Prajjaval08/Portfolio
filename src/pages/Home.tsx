import React from 'react'
import Hero3DPlaceholder from '../components/Hero3DPlaceholder'
import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <section>
      <div className="grid gap-8">
        <div className="flex flex-col gap-6">
          <div>
            <h1 className="text-5xl font-extrabold">Alex Nova — Full‑Stack Developer</h1>
            <p className="mt-3 text-gray-300 max-w-2xl">I design and build performant web apps, realtime systems, and delightful developer tools. Currently exploring WebGL shaders and edge computing.</p>
            <div className="mt-4 flex gap-3">
              <Link to="/projects" className="px-4 py-2 bg-indigo-600 rounded hover:bg-indigo-500">View projects</Link>
              <Link to="/contact" className="px-4 py-2 border border-gray-700 rounded text-gray-200">Contact</Link>
            </div>
          </div>

          <div className="flex gap-2 flex-wrap">
            <span className="text-xs px-2 py-1 bg-gray-800 rounded">React</span>
            <span className="text-xs px-2 py-1 bg-gray-800 rounded">TypeScript</span>
            <span className="text-xs px-2 py-1 bg-gray-800 rounded">Node</span>
            <span className="text-xs px-2 py-1 bg-gray-800 rounded">Three.js</span>
            <span className="text-xs px-2 py-1 bg-gray-800 rounded">Vercel</span>
          </div>
        </div>

        <Hero3DPlaceholder />
      </div>
    </section>
  )
}

