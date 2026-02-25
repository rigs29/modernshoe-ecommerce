import React, { useState, useEffect } from 'react';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import { products, getProductById, getRelatedProducts } from '../../data/products';
import './ProductDetail.css';

const ProductDetail = () => {
  const { addToCart, cartItemCount } = useCart();
  const { isAuthenticated } = useAuth();
  
  // Get product ID from URL
  const productId = new URLSearchParams(window.location.search).get('id');
  const product = getProductById(productId);
  
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('description');
  const [showZoom, setShowZoom] = useState(false);
  const [zoomPosition, setZoomPosition] = useState({ x: 0, y: 0 });
  const [addedToCart, setAddedToCart] = useState(false);
  const [showLoginPrompt, setShowLoginPrompt] = useState(false);
  
  const relatedProducts = getRelatedProducts(product?.id, 4);

  useEffect(() => {
    if (product) {
      setSelectedColor(0);
      setSelectedSize('');
      setQuantity(1);
      setSelectedImage(0);
    }
  }, [product]);

  if (!product) {
    return (
      <div className="product-not-found">
        <h2>Product Not Found</h2>
        <p>The product you're looking for doesn't exist.</p>
        <a href="/" className="back-home-btn">Go to Home</a>
      </div>
    );
  }

  const handleMouseMove = (e) => {
    if (!showZoom) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setZoomPosition({ x, y });
  };

  const handleAddToCart = () => {
    if (!isAuthenticated) {
      setShowLoginPrompt(true);
      return;
    }
    
    if (!selectedSize) {
      alert('Please select a size');
      return;
    }

    addToCart(product, selectedSize, quantity);
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  const handleBuyNow = () => {
    if (!isAuthenticated) {
      setShowLoginPrompt(true);
      return;
    }
    
    if (!selectedSize) {
      alert('Please select a size');
      return;
    }

    addToCart(product, selectedSize, quantity);
    window.location.href = '/checkout';
  };

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    
    for (let i = 0; i < 5; i++) {
      if (i < fullStars) {
        stars.push(<ion-icon key={i} name="star"></ion-icon>);
      } else if (i === fullStars && hasHalfStar) {
        stars.push(<ion-icon key={i} name="star-half"></ion-icon>);
      } else {
        stars.push(<ion-icon key={i} name="star-outline"></ion-icon>);
      }
    }
    return stars;
  };

  return (
    <div className="product-detail-page">
      {/* Breadcrumb */}
      <div className="breadcrumb">
        <a href="/">Home</a>
        <span>/</span>
        <a href="#products">Products</a>
        <span>/</span>
        <span>{product.name}</span>
      </div>

      {/* Login Prompt Modal */}
      {showLoginPrompt && (
        <div className="login-prompt-overlay" onClick={() => setShowLoginPrompt(false)}>
          <div className="login-prompt-modal" onClick={e => e.stopPropagation()}>
            <h3>Login Required</h3>
            <p>Please login to add items to your cart or make a purchase.</p>
            <div className="login-prompt-actions">
              <button onClick={() => { setShowLoginPrompt(false); window.location.href = '/?auth=true'; }}>
                Login
              </button>
              <button className="secondary" onClick={() => setShowLoginPrompt(false)}>
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="product-main-container">
        {/* Left Section - Images */}
        <div className="product-images-section">
          <div className="thumbnail-list">
            {product.images.map((img, index) => (
              <button
                key={index}
                className={`thumbnail ${selectedImage === index ? 'active' : ''}`}
                onClick={() => setSelectedImage(index)}
              >
                <img src={img} alt={`${product.name} ${index + 1}`} />
              </button>
            ))}
          </div>
          
          <div 
            className="main-image-container"
            onMouseEnter={() => setShowZoom(true)}
            onMouseLeave={() => setShowZoom(false)}
            onMouseMove={handleMouseMove}
          >
            <img 
              src={product.images[selectedImage]} 
              alt={product.name}
              className="main-image"
            />
            {showZoom && (
              <div 
                className="zoom-overlay"
                style={{
                  backgroundImage: `url(${product.images[selectedImage]})`,
                  backgroundPosition: `${zoomPosition.x}% ${zoomPosition.y}%`
                }}
              ></div>
            )}
            {product.stock <= 5 && product.stock > 0 && (
              <span className="low-stock-badge">Only {product.stock} left!</span>
            )}
          </div>
        </div>

        {/* Center Section - Product Info */}
        <div className="product-info-section">
          <div className="product-header">
            <span className="brand-name">{product.brand}</span>
            <h1 className="product-title">{product.name}</h1>
            
            <div className="product-rating">
              <div className="stars">{renderStars(product.rating)}</div>
              <span className="rating-number">{product.rating}</span>
              <span className="reviews-count">({product.reviews} reviews)</span>
            </div>
          </div>

          <div className="product-price-section">
            <span className="discount-badge">{product.discount}% OFF</span>
            <div className="price-row">
              <span className="current-price">₹{product.price.toLocaleString('en-IN')}</span>
              <span className="mrp-price">₹{product.mrp.toLocaleString('en-IN')}</span>
            </div>
            <span className="tax-info">Inclusive of all taxes</span>
          </div>

          <div className="product-description">
            <h3>Product Description</h3>
            <p>{product.description}</p>
          </div>

          <div className="product-features">
            <h3>Key Features</h3>
            <ul>
              {product.features.map((feature, index) => (
                <li key={index}>
                  <ion-icon name="checkmark-circle"></ion-icon>
                  {feature}
                </li>
              ))}
            </ul>
          </div>

          <div className="size-selection">
            <div className="size-header">
              <h3>Select Size</h3>
              <button className="size-guide-btn">Size Guide</button>
            </div>
            <div className="size-buttons">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  className={`size-btn ${selectedSize === size ? 'selected' : ''}`}
                  onClick={() => setSelectedSize(size)}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          <div className="color-selection">
            <h3>Select Color: <span>{product.colors[selectedColor].name}</span></h3>
            <div className="color-swatches">
              {product.colors.map((color, index) => (
                <button
                  key={index}
                  className={`color-swatch ${selectedColor === index ? 'selected' : ''}`}
                  style={{ backgroundColor: color.hex }}
                  onClick={() => setSelectedColor(index)}
                  title={color.name}
                ></button>
              ))}
            </div>
          </div>

          <div className="product-tabs">
            <button 
              className={`tab-btn ${activeTab === 'description' ? 'active' : ''}`}
              onClick={() => setActiveTab('description')}
            >
              Description
            </button>
            <button 
              className={`tab-btn ${activeTab === 'specs' ? 'active' : ''}`}
              onClick={() => setActiveTab('specs')}
            >
              Specifications
            </button>
            <button 
              className={`tab-btn ${activeTab === 'reviews' ? 'active' : ''}`}
              onClick={() => setActiveTab('reviews')}
            >
              Reviews
            </button>
          </div>

          <div className="tab-content">
            {activeTab === 'description' && (
              <p className="description-text">{product.description}</p>
            )}
            {activeTab === 'specs' && (
              <div className="specs-table">
                <div className="spec-row">
                  <span>Brand</span>
                  <span>{product.brand}</span>
                </div>
                <div className="spec-row">
                  <span>Category</span>
                  <span>{product.category}</span>
                </div>
                <div className="spec-row">
                  <span>Weight</span>
                  <span>280g</span>
                </div>
                <div className="spec-row">
                  <span>Warranty</span>
                  <span>6 months</span>
                </div>
              </div>
            )}
            {activeTab === 'reviews' && (
              <div className="reviews-placeholder">
                <p>Reviews will appear here. Be the first to review this product!</p>
                <button>Write a Review</button>
              </div>
            )}
          </div>
        </div>

        {/* Right Section - Buy Box */}
        <div className="buy-box-section">
          <div className="buy-box-card">
            <div className="buy-box-price">
              <span className="price">₹{product.price.toLocaleString('en-IN')}</span>
              <span className="original-price">₹{product.mrp.toLocaleString('en-IN')}</span>
              <span className="discount">{product.discount}% off</span>
            </div>

            <div className="stock-status">
              {product.stock > 0 ? (
                <span className="in-stock">
                  <ion-icon name="checkmark-circle"></ion-icon>
                  In Stock
                </span>
              ) : (
                <span className="out-of-stock">
                  <ion-icon name="close-circle"></ion-icon>
                  Out of Stock
                </span>
              )}
            </div>

            <div className="quantity-selector">
              <label>Quantity:</label>
              <div className="quantity-controls">
                <button 
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  disabled={quantity <= 1}
                >
                  <ion-icon name="remove"></ion-icon>
                </button>
                <span>{quantity}</span>
                <button 
                  onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                  disabled={quantity >= product.stock}
                >
                  <ion-icon name="add"></ion-icon>
                </button>
              </div>
            </div>

            <div className="buy-buttons">
              <button 
                className={`add-to-cart-btn ${addedToCart ? 'added' : ''}`}
                onClick={handleAddToCart}
                disabled={product.stock === 0}
              >
                <ion-icon name={addedToCart ? 'checkmark' : 'cart'}></ion-icon>
                {addedToCart ? 'Added to Cart' : 'Add to Cart'}
              </button>
              <button 
                className="buy-now-btn"
                onClick={handleBuyNow}
                disabled={product.stock === 0}
              >
                <ion-icon name="flash"></ion-icon>
                Buy Now
              </button>
            </div>

            <div className="delivery-section">
              <h4>Delivery</h4>
              <div className="pincode-input">
                <input 
                  type="text" 
                  placeholder="Enter PIN code" 
                  maxLength={6}
                />
                <button>Check</button>
              </div>
              <p className="delivery-estimate">Delivery by Tomorrow - 3 business days</p>
            </div>

            <div className="wishlist-section">
              <button className="wishlist-btn">
                <ion-icon name="heart-outline"></ion-icon>
                Add to Wishlist
              </button>
            </div>

            <div className="seller-info">
              <span>Sold by:</span>
              <span className="seller-name">ModernShoe Official</span>
            </div>

            <div className="secure-badges">
              <div className="badge">
                <ion-icon name="shield-checkmark"></ion-icon>
                <span>Secure Payment</span>
              </div>
              <div className="badge">
                <ion-icon name="return-up-back"></ion-icon>
                <span>Easy Returns</span>
              </div>
              <div className="badge">
                <ion-icon name="truck"></ion-icon>
                <span>Free Delivery</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Related Products Section */}
      <div className="related-products-section">
        <h2>Related Products</h2>
        <div className="related-products-grid">
          {relatedProducts.map((relProduct) => (
            <div 
              key={relProduct.id} 
              className="related-product-card"
              onClick={() => window.location.href = `/product?id=${relProduct.id}`}
            >
              <div className="related-product-image">
                <img src={relProduct.image} alt={relProduct.name} />
              </div>
              <div className="related-product-info">
                <h4>{relProduct.name}</h4>
                <div className="related-product-price">
                  <span className="price">₹{relProduct.price.toLocaleString('en-IN')}</span>
                  <span className="mrp">₹{relProduct.mrp.toLocaleString('en-IN')}</span>
                </div>
                <button className="view-btn">View Product</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
