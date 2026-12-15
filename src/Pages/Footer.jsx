import React from 'react'

const Footer = () => {
  return (
    <div>
      <footer className="bg-gray-950 text-white px-6 md:px-16 py-12">

        <div className="flex flex-col md:flex-row justify-between gap-8">

          <div>
            <h2 className="text-3xl font-bold text-indigo-400">
              TaskFlow.
            </h2>

            <p className="text-gray-400 mt-4">
              Organize your work. Simplify your life.
            </p>
          </div>

          <div className="text-gray-400 text-sm">
            <p>Built with React & Tailwind CSS</p>
            <p className="mt-4">
              © 2026 TaskFlow. All rights reserved.
            </p>
          </div>

        </div>

      </footer>
    </div>
  )
}

export default Footer
