import React from 'react'
import Comp2 from './Comp2'
import { products } from '../App'
import { Link } from 'react-router'

const Comp3 = () => {

  return (
    <div>

      {
        products.map((product) => {
          return (
            <div key={product.id} >

              <h1>{product.name}</h1>
              <h1>{product.price}</h1>
              <Link to={`/detail/${product.id}`} >detail</Link>
            </div>
          )
        })
      }
    </div>
  )
}

export default Comp3