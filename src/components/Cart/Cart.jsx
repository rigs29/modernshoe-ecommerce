import React, { useState, useEffect } from 'react';
import { useCart } from '../../context/CartContext';
import './Cart.css';

const Cart = () => {
  const {
    cartItems,
    savedItems,
    promoCode,
    discount,
    isLoaded,
    removeFromCart,
    updateQuantity,
    saveForLater,
    moveToCart,
    applyPromoCode,
    removePromoCode,
    getSubtotal,
    getDiscountAmount,
    getShipping,
    getTax,
    getTotal,
    getFreeShippingProgress,
    getFreeShippingAmount
  } = useCart();

  const [showPromo, setShowPromo] = useState(false);
  const [promoInput, setPromoInput] = useState('');
  const [promoMessage, setPromoMessage] = useState({ type: '', message: '' });
  const [removingItem, setRemovingItem] = useState(null);
  const [showSaved, setShowSaved] = useState(false);
  const [undoItem, setUndoItem] = useState(null);
  const [pincodeInput, setPincodeInput] = useState('');
  const [estimatedDelivery, setEstimatedDelivery] = useState(null);
  const [isCalculatingDelivery, setIsCalculatingDelivery] = useState(false);
  const [animatedTotal, setAnimatedTotal] = useState(0);

  // Show loading while cart is loading from localStorage
  if (!isLoaded) {
    return (
      <div className="cart-page">
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '50vh' }}>
          <div className="loading-spinner"></div>
        </div>
      </div>
    );
  }

  // Calculate delivery estimate
  const handleCalculateDelivery = () => {
    if (pincodeInput.length === 6) {
      setIsCalculatingDelivery(true);
      
      setTimeout(() => {
        const days = Math.floor(Math.random() * 3) + 3;
        const date = new Date();
        date.setDate(date.getDate() + days);
        setEstimatedDelivery({
          date: date.toLocaleDateString('en-IN', { 
            weekday: 'short', 
            month: 'short', 
            day: 'numeric' 
          }),
          days: days
        });
        setIsCalculatingDelivery(false);
      }, 1500);
    }
  };

  // Animate total when it changes
  useEffect(() => {
    const target = getTotal();
    const duration = 500;
    const start = animatedTotal;
    const startTime = Date.now();

    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easeOut = 1 - Math.pow(1 - progress, 3);
      setAnimatedTotal(start + (target - start) * easeOut);

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    animate();
  }, [getTotal(), cartItems.length]);

  const handleQuantityChange = (id, size, delta) => {
    const item = cartItems.find(i => i.id === id && i.size === size);
    if (item) {
      const newQty = item.quantity + delta;
      if (newQty >= 1 && newQty <= 10) {
        updateQuantity(id, size, newQty);
      }
    }
  };

  const handleRemove = (item) => {
    setRemovingItem({ id: item.id, size: item.size });
    setUndoItem(item);
    
    setTimeout(() => {
      removeFromCart(item.id, item.size);
      setRemovingItem(null);
      setUndoItem(null);
    }, 300);
  };

  const handleUndo = () => {
    if (undoItem) {
      // Re-add the item
      setUndoItem(null);
    }
  };

  const handleApplyPromo = () => {
    if (!promoInput.trim()) return;
    
    const result = applyPromoCode(promoInput);
    if (result.success) {
      setPromoMessage({ type: 'success', message: `Code applied! You save ₹${result.discount}` });
    } else {
      setPromoMessage({ type: 'error', message: result.message });
    }
    
    setTimeout(() => setPromoMessage({ type: '', message: '' }), 3000);
  };

  const freeShippingProgress = getFreeShippingProgress();
  const freeShippingAmount = getFreeShippingAmount();

  if (cartItems.length === 0 && savedItems.length === 0) {
    return (
      <div className="cart-page">
        <div className="cart-empty">
          <div className="empty-cart-icon">
            <ion-icon name="cart-outline"></ion-icon>
          </div>
          <h2>Your cart is empty</h2>
          <p>Looks like you haven't added any items to your cart yet.</p>
          <button className="continue-shopping-btn" onClick={() => window.location.href = '/'}>
            Continue Shopping
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <div className="cart-container">
        {/* Left Side - Cart Items */}
        <div className="cart-items-section">
          <h1 className="cart-title">Shopping Cart ({cartItems.length} items)</h1>
          
          {/* Free Shipping Progress Bar */}
          {freeShippingAmount > 0 && (
            <div className="free-shipping-bar">
              <div className="shipping-progress-info">
                <ion-icon name="truck-outline"></ion-icon>
                <span>You're ₹{freeShippingAmount.toLocaleString('en-IN')} away from FREE Shipping!</span>
              </div>
              <div className="progress-bar">
                <div 
                  className="progress-fill" 
                  style={{ width: `${freeShippingProgress}%` }}
                ></div>
              </div>
            </div>
          )}

          {freeShippingAmount === 0 && (
            <div className="free-shipping-complete">
              <ion-icon name="checkmark-circle"></ion-icon>
              <span>You've unlocked FREE Shipping!</span>
            </div>
          )}

          {/* Cart Items List */}
          <div className="cart-items-list">
            {cartItems.map((item) => (
              <div 
                key={`${item.id}-${item.size}`} 
                className={`cart-item-card ${removingItem?.id === item.id && removingItem?.size === item.size ? 'removing' : ''}`}
              >
                <div className="item-image">
                  <img src={item.image} alt={item.name} />
                </div>
                
                <div className="item-details">
                  <div className="item-header">
                    <h3>{item.name}</h3>
                    <span className="item-price">₹{(item.price * item.quantity).toLocaleString('en-IN')}</span>
                  </div>
                  
                  <div className="item-variants">
                    <div className="size-selector">
                      <label>Size:</label>
                      <select defaultValue={item.size}>
                        <option value="S">S</option>
                        <option value="M">M</option>
                        <option value="L">L</option>
                        <option value="XL">XL</option>
                      </select>
                    </div>
                  </div>

                  <div className="item-actions">
                    {/* Quantity Selector */}
                    <div className="quantity-selector">
                      <button 
                        onClick={() => handleQuantityChange(item.id, item.size, -1)}
                        disabled={item.quantity <= 1}
                      >
                        <ion-icon name="remove"></ion-icon>
                      </button>
                      <span>{item.quantity}</span>
                      <button 
                        onClick={() => handleQuantityChange(item.id, item.size, 1)}
                        disabled={item.quantity >= 10}
                      >
                        <ion-icon name="add"></ion-icon>
                      </button>
                    </div>

                    <div className="action-buttons">
                      <button 
                        className="save-later-btn"
                        onClick={() => saveForLater(item)}
                      >
                        <ion-icon name="bookmark-outline"></ion-icon>
                        Save for Later
                      </button>
                      <button 
                        className="remove-btn"
                        onClick={() => handleRemove(item)}
                      >
                        <ion-icon name="trash-outline"></ion-icon>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}

            {/* Undo Notification */}
            {undoItem && (
              <div className="undo-notification">
                <span>Item removed</span>
                <button onClick={handleUndo}>Undo</button>
              </div>
            )}

            {/* Saved Items Section */}
            {savedItems.length > 0 && (
              <div className="saved-items-section">
                <button 
                  className="saved-items-toggle"
                  onClick={() => setShowSaved(!showSaved)}
                >
                  <ion-icon name={`chevron-${showSaved ? 'up' : 'down'}-outline`}></ion-icon>
                  Saved Items ({savedItems.length})
                </button>
                
                {showSaved && (
                  <div className="saved-items-list">
                    {savedItems.map((item) => (
                      <div key={`saved-${item.id}-${item.size}`} className="saved-item">
                        <img src={item.image} alt={item.name} />
                        <div className="saved-item-info">
                          <h4>{item.name}</h4>
                          <span>Size: {item.size}</span>
                          <span className="saved-price">₹{item.price.toLocaleString('en-IN')}</span>
                        </div>
                        <button 
                          className="move-to-cart-btn"
                          onClick={() => moveToCart(item)}
                        >
                          Move to Cart
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* PIN Code Delivery Calculator */}
            <div className="delivery-calculator">
              <div className="delivery-input-section">
                <ion-icon name="location-outline"></ion-icon>
                <input
                  type="text"
                  placeholder="Enter PIN code"
                  value={pincodeInput}
                  onChange={(e) => setPincodeInput(e.target.value.replace(/\D/g, '').slice(0, 6))}
                  maxLength={6}
                />
                <button 
                  onClick={handleCalculateDelivery}
                  disabled={pincodeInput.length !== 6 || isCalculatingDelivery}
                >
                  {isCalculatingDelivery ? (
                    <span className="spinner"></span>
                  ) : (
                    'Check'
                  )}
                </button>
              </div>
              
              {estimatedDelivery && (
                <div className="delivery-estimate">
                  <ion-icon name="time-outline"></ion-icon>
                  <span>Arrives by {estimatedDelivery.date} ({estimatedDelivery.days}-5 business days)</span>
                </div>
              )}
            </div>

            {/* Promo Code Section */}
            <div className="promo-code-section">
              <button 
                className="promo-toggle"
                onClick={() => setShowPromo(!showPromo)}
              >
                <ion-icon name="pricetag-outline"></ion-icon>
                Have a Promo Code?
              </button>
              
              {showPromo && (
                <div className="promo-input-area">
                  {promoCode ? (
                    <div className="promo-applied">
                      <span className="promo-badge">{promoCode}</span>
                      <span className="discount-text">-{discount}% OFF</span>
                      <button onClick={removePromoCode} className="remove-promo">
                        <ion-icon name="close-circle"></ion-icon>
                      </button>
                    </div>
                  ) : (
                    <>
                      <input
                        type="text"
                        placeholder="Enter promo code"
                        value={promoInput}
                        onChange={(e) => setPromoInput(e.target.value.toUpperCase())}
                      />
                      <button onClick={handleApplyPromo}>Apply</button>
                    </>
                  )}
                  {promoMessage.message && (
                    <p className={`promo-message ${promoMessage.type}`}>
                      {promoMessage.message}
                    </p>
                  )}
                </div>
              )}
            </div>

            {/* Recently Viewed / Recommended */}
            <div className="recommended-section">
              <h3>You May Also Like</h3>
              <div className="recommended-scroll">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="recommended-item">
                    <div className="recommended-image">
                      <img src={`/src/assets/product-${i}.png`} alt="Product" />
                    </div>
                    <h4>Premium Shoe</h4>
                    <span className="recommended-price">₹{2000 + i * 500}</span>
                    <button><ion-icon name="cart"></ion-icon> Add</button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right Side - Order Summary */}
        <div className="order-summary-section">
          <div className="order-summary-card">
            <h2>Order Summary</h2>
            
            <div className="summary-details">
              <div className="summary-row">
                <span>Subtotal ({cartItems.length} items)</span>
                <span>₹{getSubtotal().toLocaleString('en-IN')}</span>
              </div>
              
              {discount > 0 && (
                <div className="summary-row discount">
                  <span>Discount ({promoCode})</span>
                  <span>-₹{getDiscountAmount().toLocaleString('en-IN')}</span>
                </div>
              )}
              
              <div className="summary-row">
                <span>Shipping</span>
                <span>{getShipping() === 0 ? 'FREE' : `₹${getShipping()}`}</span>
              </div>
              
              <div className="summary-row">
                <span>Tax (12%)</span>
                <span>₹{getTax().toLocaleString('en-IN')}</span>
              </div>
              
              <div className="summary-divider"></div>
              
              <div className="summary-row total">
                <span>Total</span>
                <span className="animated-price">₹{Math.round(animatedTotal).toLocaleString('en-IN')}</span>
              </div>
            </div>

            <button className="checkout-btn" onClick={() => window.location.href = '/checkout'}>
              Proceed to Checkout
              <ion-icon name="arrow-forward"></ion-icon>
            </button>

            {/* Secure Checkout Badges */}
            <div className="secure-badges">
              <div className="badge">
                <ion-icon name="lock-closed"></ion-icon>
                <span>Secure Payment</span>
              </div>
              <div className="badge">
                <ion-icon name="shield-checkmark"></ion-icon>
                <span>Money Back</span>
              </div>
              <div className="badge">
                <ion-icon name="flash"></ion-icon>
                <span>Fast Delivery</span>
              </div>
              <div className="badge">
                <ion-icon name="globe"></ion-icon>
                <span>SSL Secured</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Sticky Checkout Button */}
      <div className="mobile-sticky-checkout">
        <div className="mobile-total">
          <span>Total:</span>
          <span className="mobile-price">₹{Math.round(animatedTotal).toLocaleString('en-IN')}</span>
        </div>
        <button onClick={() => window.location.href = '/checkout'}>
          Checkout
          <ion-icon name="arrow-forward"></ion-icon>
        </button>
      </div>
    </div>
  );
};

export default Cart;
