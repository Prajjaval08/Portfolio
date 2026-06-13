import React from 'react'

export default function About() {
  return (
    <section>
      <h2 className="text-2xl font-semibold">About</h2>

      <div className="mt-4 text-gray-300">
        <p>
          Hi — I’m Alex Nova, a full-stack developer who builds highly-performant web applications
          with a focus on developer experience and polished UIs. I enjoy working across the stack,
          from designing APIs and data models to creating delightful frontend experiences.
        </p>

        <h3 className="mt-6 font-semibold text-gray-100">Core skills</h3>
        <ul className="mt-2 flex flex-wrap gap-2">
          <li className="text-xs px-2 py-1 bg-gray-800 rounded">TypeScript</li>
          <li className="text-xs px-2 py-1 bg-gray-800 rounded">React</li>
          <li className="text-xs px-2 py-1 bg-gray-800 rounded">Node.js</li>
          <li className="text-xs px-2 py-1 bg-gray-800 rounded">Postgres</li>
          <li className="text-xs px-2 py-1 bg-gray-800 rounded">GraphQL / REST</li>
          <li className="text-xs px-2 py-1 bg-gray-800 rounded">Testing (Jest, Playwright)</li>
        </ul>

        <h3 className="mt-6 font-semibold text-gray-100">Contact</h3>
        <p className="mt-2 text-gray-300">Email: alex.nova@example.com · Location: Remote</p>
        <p className="mt-2 text-gray-400 text-sm">Find me on GitHub: https://github.com/example</p>
      </div>
    </section>
  )
}

