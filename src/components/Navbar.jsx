import React from 'react'
import { Link, NavLink } from 'react-router-dom'
import Button from './Button'
import { useTheme } from './ThemeContext'

const Navbar = () => {
  const { theme, toggleTheme } = useTheme()
  return (
    <nav className="bg-white dark:bg-gray-900 shadow">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/" className="text-xl font-bold">PLP Task Manager</Link>
        <div className="flex items-center gap-3">
          <NavLink to="/" className={({isActive}) => isActive ? 'text-blue-600' : 'text-gray-700 dark:text-gray-300'}>Home</NavLink>
          <NavLink to="/tasks" className={({isActive}) => isActive ? 'text-blue-600' : 'text-gray-700 dark:text-gray-300'}>Tasks</NavLink>
          <NavLink to="/api" className={({isActive}) => isActive ? 'text-blue-600' : 'text-gray-700 dark:text-gray-300'}>API Data</NavLink>
          <Button onClick={toggleTheme} variant="secondary" size="sm">
            {theme === 'dark' ? 'Light' : 'Dark'}
          </Button>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
