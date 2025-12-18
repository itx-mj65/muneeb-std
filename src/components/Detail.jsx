import React from 'react'
import { useParams } from 'react-router'
import { products } from '../App'

const Detail = () => {
    const { id } = useParams()

    let filterproduct = products.filter((product) => product.id == id)


    console.log(filterproduct)
    if (filterproduct.length === 0) return <div>Product not found</div>

    return (
        <div>
            {filterproduct.map((product) => {
                return (
                    <div key={product.id} >
                        <h1>{product.name}</h1>
                        <h1>{product.price}</h1>
                        <h1>{product.desc}</h1>
                    </div>
                )
            })}

        </div>
    )
}

export default Detail