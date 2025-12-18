import React from 'react'
import Comp3 from './components/Comp3'
import Detail from './components/Detail'
import { Routes, Route, Link } from 'react-router'

export const products = [
  { id: 1, name: 'Product A', price: 10, desc: 'Description for product A' },
  { id: 2, name: 'Product B', price: 20, desc: 'Description for product B' },
  { id: 3, name: 'Product C', price: 30, desc: 'Description for product C' },
]

const App = () => {
  return (
    <div>
      <nav style={{ padding: 10 }}>
        <Link to="/">Home</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Comp3 />} />
        <Route path="/detail/:id" element={<Detail />} />
      </Routes>
    </div>
  )
}

export default App