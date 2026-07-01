import React from 'react'
import { Link } from "react-router-dom";

const ProductCard = ({item}) => {
  return (
                <div className="product-card">
              
              <img 
                src={item.image} 
                className="product-card-image" 
              />

              <div className="product-card-content">
                <h3 className='product-card-name'>{item.name}</h3>
                <p className='product-card-price'>₹{item.price}</p>

                <div className='product-card-actions'> 
                  <Link 
    
                    className='btn btn-primary'
                  >
                    View Details
                  </Link>

                  <button className='btn btn-secondary'>
                    Add to Cart
                  </button>
                </div>
              </div>

            </div>
  )
}
export default ProductCard
