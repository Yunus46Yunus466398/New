import React, { useEffect, useState } from 'react'
import { div, title } from 'framer-motion/client'

const Product = () => {
    const[product , setProduct] = useState([])
    const getProduct = async() =>{
        try {
            const responce = await fetch('https://dummyjson .com/products')
            const data = await responce.json()
        setProduct(data.products)
        }
        catch(err) {
            console.err(err);
            
        }
    }
    useEffect(() => {
        getProduct()
    },[])
  return (
    <div>
        <div>

        {product.map((prod, index) => (
            <div key={index}>
                <h1>{prod.title}</h1>
            </div>
        ))};
        {product.map((prod, index) => (
            <div key={index}>
                <h1>{prod.description}</h1>
            </div>
        ))}
        </div>
    </div>
  )
}

export default Product
