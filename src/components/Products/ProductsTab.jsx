import React, { useState } from 'react'
import './ProductsTab.css'
import { useCart } from '../../context/CartContext'
import product1 from '../../assets/product-1.png'
import product2 from '../../assets/product-2.png'
import product3 from '../../assets/product-3.png'
import product4 from '../../assets/product-4.png'
import product5 from '../../assets/product-5.png'
import product6 from '../../assets/product-6.png'

const allProducts = [
  {
    id: 1,
    name: 'CloudMotion',
    image: product1,
    price: 2500
  },
  {
    id: 2,
    name: 'Nebula flex',
    image: product2,
    price: 3300
  },
  {
    id: 3,
    name: 'Aether Glide',
    image: product3,
    price: 4150
  },
  { 
    id: 4,
    name: 'Stellar Wave',
    image: product4,
    price: 5000
  },
  {
    id: 5,
    name: 'Lunar Eclipse',
    image: product5,
    price: 5800 
  },
  { 
    id: 6,
    name: 'Solar Flare',
    image: product6,
    price: 6650
  }
]

const ProductTab = () => {
  const { addToCart } = useCart();
  const [addingId, setAddingId] = useState(null);

  const handleAddToCart = (e, product) => {
    e.stopPropagation();
    setAddingId(product.id);
    addToCart(product, 'M', 1);
    
    setTimeout(() => {
      setAddingId(null);
    }, 1000);
  };

  const handleProductClick = (productId) => {
    window.location.href = `/product?id=${productId}`;
  };

  return (
    <div className="product-tab" id='products'>
      <div className="product-title">
        <h2>New Arrival</h2>
        <button><ion-icon name="arrow-forward-outline"></ion-icon></button>
      </div>

      <div className="product-list">
        {allProducts.map((product) => (
          <div 
            className='product-item' 
            key={product.id}
            onClick={() => handleProductClick(product.id)}
          >
            <img src={product.image} alt={product.name} />
            <div>
            <h3>{product.name}</h3>
            <p>₹{product.price.toLocaleString('en-IN')}</p>
            <button 
              className={addingId === product.id ? 'added' : ''}
              onClick={(e) => handleAddToCart(e, product)}
            >
              <ion-icon name={addingId === product.id ? 'checkmark' : 'cart'}></ion-icon> 
              {addingId === product.id ? 'Added to Cart' : 'Add to cart'}
            </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default ProductTab
