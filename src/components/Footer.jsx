import React from 'react'

const Footer = () => {
  return (
    <footer className="bg-white dark:bg-gray-900 shadow mt-auto">
      <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8 text-center text-gray-500 dark:text-gray-400">
        <div className="mb-2">
          <a href="#" className="mx-2 hover:underline">Privacy</a>
          <a href="#" className="mx-2 hover:underline">Terms</a>
          <a href="#" className="mx-2 hover:underline">Contact</a>
        </div>
        <div>© {new Date().getFullYear()} PLP Task Manager. All rights reserved.</div>
      </div>
    </footer>
  )
}

export default Footer
