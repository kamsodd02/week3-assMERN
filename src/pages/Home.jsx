import React from 'react'
import Card from '../components/Card'

const Home = () => {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      <Card>
        <h3 className="text-xl font-semibold mb-2">Welcome</h3>
        <p>This is a demo Task Manager built with Vite, React and Tailwind CSS.</p>
      </Card>
      <Card>
        <h3 className="text-xl font-semibold mb-2">Instructions</h3>
        <ul className="list-disc pl-5">
          <li>Go to Tasks to manage your to-do items.</li>
          <li>Use API Data to see fetched posts with search & pagination.</li>
        </ul>
      </Card>
    </div>
  )
}

export default Home
