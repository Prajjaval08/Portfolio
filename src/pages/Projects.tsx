import React from 'react'

type Project = {
  id: string
  title: string
  description: string
  tech: string[]
  repo?: string
  demo?: string
}

const projects: Project[] = [
  {
    id: '1',
    title: 'Nebula CMS',
    description: 'A performant headless CMS optimized for developer workflows, built with Node, Prisma, and Postgres.',
    tech: ['TypeScript', 'Node.js', 'Prisma', 'Postgres'],
    repo: 'https://github.com/example/nebula-cms',
    demo: 'https://nebula.example.com'
  },
  {
    id: '2',
    title: 'Orbit Visualizer',
    description: '3D orbital visualizer using Three.js and React Three Fiber with WebGL shaders for realtime effects.',
    tech: ['React', 'Three.js', 'R3F', 'GLSL'],
    repo: 'https://github.com/example/orbit-visualizer'
  },
  {
    id: '3',
    title: 'Realtime Chat (Edge)',
    description: 'A low-latency chat app deployed to the edge, built with WebSockets and serverless functions.',
    tech: ['React', 'WebSocket', 'Vercel'],
    demo: 'https://chat.example.com'
  }
]

export default function Projects() {
  return (
    <section>
      <h2 className="text-2xl font-semibold">Projects</h2>
      <p className="mt-4 text-gray-300">Featured work — click through to view source or demo.</p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {projects.map((p) => (
          <article key={p.id} className="p-4 bg-gray-800 rounded-lg border border-gray-700">
            <h3 className="text-lg font-semibold">{p.title}</h3>
            <p className="text-gray-300 mt-2">{p.description}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {p.tech.map((t) => (
                <span key={t} className="text-xs px-2 py-1 bg-gray-700 rounded text-gray-200">{t}</span>
              ))}
            </div>
            <div className="mt-4 flex gap-3">
              {p.repo && (
                <a href={p.repo} target="_blank" rel="noreferrer" className="text-sm text-indigo-400 hover:underline">Source</a>
              )}
              {p.demo && (
                <a href={p.demo} target="_blank" rel="noreferrer" className="text-sm text-indigo-400 hover:underline">Live demo</a>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

