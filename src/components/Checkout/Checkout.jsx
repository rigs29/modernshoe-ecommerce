import React, { useState, useEffect } from 'react';
import { useCart } from '../../context/CartContext';
import './Checkout.css';

const Checkout = () => {
const {
    cartItems,
    promoCode,
    discount,
    getSubtotal,
    getDiscountAmount,
    getShipping,
    getTax,
    getTotal,
    clearCart,
    applyPromoCode,
    removePromoCode
  } = useCart();

  const [currentStep, setCurrentStep] = useState(1);
  const [isProcessing, setIsProcessing] = useState(false);
  const [orderComplete, setOrderComplete] = useState(false);
  const [orderId, setOrderId] = useState('');
  const [animatedTotal, setAnimatedTotal] = useState(0);

  const [shippingAddress, setShippingAddress] = useState({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    pincode: '',
    saved: false
  });

  const [errors, setErrors] = useState({});
  const [savedAddresses] = useState([
    { id: 1, name: 'Home', address: '123 Main Street, Mumbai 400001' },
    { id: 2, name: 'Office', address: '456 Tech Park, Bangalore 560001' }
  ]);

  const [deliveryMethod, setDeliveryMethod] = useState('standard');
  const [paymentMethod, setPaymentMethod] = useState('card');
  
  const [cardDetails, setCardDetails] = useState({
    number: '',
    name: '',
    expiry: '',
    cvv: ''
  });
  
  const [upiId, setUpiId] = useState('');
  const [showPromo, setShowPromo] = useState(false);
  const [promoInput, setPromoInput] = useState('');

  const getCardType = (number) => {
    const patterns = {
      visa: /^4/,
      mastercard: /^5[1-5]/,
      amex: /^3[47]/,
      discover: /^6(?:011|5)/
    };
    
    for (const [type, pattern] of Object.entries(patterns)) {
      if (pattern.test(number)) return type;
    }
    return 'unknown';
  };

  const cardType = getCardType(cardDetails.number.replace(/\s/g, ''));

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
  }, [getTotal(), deliveryMethod]);

  const validateForm = () => {
    const newErrors = {};
    
    if (!shippingAddress.fullName.trim()) {
      newErrors.fullName = 'Full name is required';
    }
    
    if (!shippingAddress.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(shippingAddress.email)) {
      newErrors.email = 'Invalid email format';
    }
    
    if (!shippingAddress.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^\d{10}$/.test(shippingAddress.phone)) {
      newErrors.phone = 'Invalid phone number';
    }
    
    if (!shippingAddress.address.trim()) {
      newErrors.address = 'Address is required';
    }
    
    if (!shippingAddress.pincode.trim()) {
      newErrors.pincode = 'PIN code is required';
    } else if (!/^\d{6}$/.test(shippingAddress.pincode)) {
      newErrors.pincode = 'Invalid PIN code';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    let processedValue = value;
    
    if (name === 'phone' || name === 'pincode') {
      processedValue = value.replace(/\D/g, '').slice(0, name === 'pincode' ? 6 : 10);
    }
    
    setShippingAddress(prev => ({ ...prev, [name]: processedValue }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleCardInputChange = (e) => {
    const { name, value } = e.target;
    let processedValue = value;
    
    if (name === 'number') {
      processedValue = value.replace(/\D/g, '').replace(/(\d{4})/g, '$1 ').trim().slice(0, 19);
    } else if (name === 'expiry') {
      processedValue = value.replace(/\D/g, '').replace(/(\d{2})(\d)/, '$1/$2').slice(0, 5);
    } else if (name === 'cvv') {
      processedValue = value.replace(/\D/g, '').slice(0, 4);
    } else if (name === 'name') {
      processedValue = value.toUpperCase();
    }
    
    setCardDetails(prev => ({ ...prev, [name]: processedValue }));
  };

  const handleDeliveryChange = (method) => {
    setDeliveryMethod(method);
  };

  const handlePaymentMethodChange = (method) => {
    setPaymentMethod(method);
  };

  const handleSelectSavedAddress = (addr) => {
    setShippingAddress(prev => ({
      ...prev,
      address: addr.address,
      saved: true
    }));
  };

  const handleNextStep = () => {
    if (currentStep === 1 && !validateForm()) {
      return;
    }
    if (currentStep < 4) {
      setCurrentStep(prev => prev + 1);
    }
  };

  const handlePrevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(prev => prev - 1);
    }
  };

  const handlePlaceOrder = () => {
    setIsProcessing(true);
    
    setTimeout(() => {
      const newOrderId = 'ORD-' + Math.random().toString(36).substr(2, 9).toUpperCase();
      setOrderId(newOrderId);
      setIsProcessing(false);
      setOrderComplete(true);
      clearCart();
    }, 3000);
  };

  const getShippingCost = () => {
    if (deliveryMethod === 'express') return 99;
    return getSubtotal() > 1000 ? 0 : 149;
  };

  if (orderComplete) {
    return (
      <div className="checkout-page">
        <div className="order-success">
          <div className="success-animation">
            <div className="checkmark-circle">
              <ion-icon name="checkmark"></ion-icon>
            </div>
          </div>
          <h1>Order Confirmed!</h1>
          <p className="order-id">Order ID: <strong>{orderId}</strong></p>
          <p className="delivery-estimate">Estimated Delivery: 5-7 business days</p>
          
          <div className="success-actions">
            <button className="track-order-btn">
              <ion-icon name="location"></ion-icon>
              Track Order
            </button>
            <button className="continue-shopping-btn" onClick={() => window.location.href = '/'}>
              Continue Shopping
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (cartItems.length === 0) {
    return (
      <div className="checkout-page">
        <div className="checkout-empty">
          <ion-icon name="cart-outline"></ion-icon>
          <h2>Your cart is empty</h2>
          <button onClick={() => window.location.href = '/'}>Continue Shopping</button>
        </div>
      </div>
    );
  }

  return (
    <div className="checkout-page">
      <div className="checkout-progress">
        <div className={`progress-step ${currentStep >= 1 ? 'active' : ''} ${currentStep > 1 ? 'completed' : ''}`}>
          <div className="step-circle">
            {currentStep > 1 ? <ion-icon name="checkmark"></ion-icon> : '1'}
          </div>
          <span>Cart</span>
        </div>
        <div className="progress-line"></div>
        <div className={`progress-step ${currentStep >= 2 ? 'active' : ''} ${currentStep > 2 ? 'completed' : ''}`}>
          <div className="step-circle">
            {currentStep > 2 ? <ion-icon name="checkmark"></ion-icon> : '2'}
          </div>
          <span>Shipping</span>
        </div>
        <div className="progress-line"></div>
        <div className={`progress-step ${currentStep >= 3 ? 'active' : ''} ${currentStep > 3 ? 'completed' : ''}`}>
          <div className="step-circle">
            {currentStep > 3 ? <ion-icon name="checkmark"></ion-icon> : '3'}
          </div>
          <span>Payment</span>
        </div>
        <div className="progress-line"></div>
        <div className={`progress-step ${currentStep >= 4 ? 'active' : ''}`}>
          <div className="step-circle">4</div>
          <span>Review</span>
        </div>
      </div>

      <div className="checkout-container">
        <div className="checkout-form-section">
          {currentStep === 1 && (
            <div className="form-step">
              <h2>Cart Review</h2>
              <div className="cart-review-items">
                {cartItems.map((item) => (
                  <div key={`${item.id}-${item.size}`} className="review-item">
                    <img src={item.image} alt={item.name} />
                    <div className="review-item-details">
                      <h3>{item.name}</h3>
                      <p>Size: {item.size} | Qty: {item.quantity}</p>
                    </div>
                    <span className="review-item-price">₹{(item.price * item.quantity).toLocaleString('en-IN')}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {currentStep === 2 && (
            <div className="form-step">
              <h2>Shipping Address</h2>
              
              {savedAddresses.length > 0 && (
                <div className="saved-addresses">
                  <h4>Saved Addresses</h4>
                  <div className="address-cards">
                    {savedAddresses.map((addr) => (
                      <div 
                        key={addr.id} 
                        className="address-card"
                        onClick={() => handleSelectSavedAddress(addr)}
                      >
                        <ion-icon name="location"></ion-icon>
                        <div>
                          <strong>{addr.name}</strong>
                          <p>{addr.address}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="address-form">
                <div className="form-group">
                  <label>Full Name</label>
                  <input
                    type="text"
                    name="fullName"
                    value={shippingAddress.fullName}
                    onChange={handleInputChange}
                    className={errors.fullName ? 'error' : ''}
                    placeholder="Enter your full name"
                  />
                  {errors.fullName && <span className="error-message">{errors.fullName}</span>}
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Email</label>
                    <input
                      type="email"
                      name="email"
                      value={shippingAddress.email}
                      onChange={handleInputChange}
                      className={errors.email ? 'error' : ''}
                      placeholder="your@email.com"
                    />
                    {errors.email && <span className="error-message">{errors.email}</span>}
                  </div>
                  <div className="form-group">
                    <label>Phone</label>
                    <input
                      type="tel"
                      name="phone"
                      value={shippingAddress.phone}
                      onChange={handleInputChange}
                      className={errors.phone ? 'error' : ''}
                      placeholder="1234567890"
                      maxLength={10}
                    />
                    {errors.phone && <span className="error-message">{errors.phone}</span>}
                  </div>
                </div>

                <div className="form-group">
                  <label>Address</label>
                  <input
                    type="text"
                    name="address"
                    value={shippingAddress.address}
                    onChange={handleInputChange}
                    className={errors.address ? 'error' : ''}
                    placeholder="Street address"
                  />
                  {errors.address && <span className="error-message">{errors.address}</span>}
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>City</label>
                    <input
                      type="text"
                      name="city"
                      value={shippingAddress.city}
                      onChange={handleInputChange}
                      placeholder="City"
                    />
                  </div>
                  <div className="form-group">
                    <label>State</label>
                    <input
                      type="text"
                      name="state"
                      value={shippingAddress.state}
                      onChange={handleInputChange}
                      placeholder="State"
                    />
                  </div>
                  <div className="form-group">
                    <label>PIN Code</label>
                    <input
                      type="text"
                      name="pincode"
                      value={shippingAddress.pincode}
                      onChange={handleInputChange}
                      className={errors.pincode ? 'error' : ''}
                      placeholder="123456"
                      maxLength={6}
                    />
                    {errors.pincode && <span className="error-message">{errors.pincode}</span>}
                  </div>
                </div>
              </div>

              <div className="delivery-method">
                <h3>Delivery Method</h3>
                <div className="delivery-options">
                  <label className={`delivery-option ${deliveryMethod === 'standard' ? 'selected' : ''}`}>
                    <input
                      type="radio"
                      name="delivery"
                      checked={deliveryMethod === 'standard'}
                      onChange={() => handleDeliveryChange('standard')}
                    />
                    <div className="option-content">
                      <ion-icon name="cube-outline"></ion-icon>
                      <div>
                        <strong>Standard Delivery</strong>
                        <span>5-7 business days</span>
                      </div>
                      <span className="option-price">{getSubtotal() > 1000 ? 'FREE' : '₹149'}</span>
                    </div>
                  </label>
                  <label className={`delivery-option ${deliveryMethod === 'express' ? 'selected' : ''}`}>
                    <input
                      type="radio"
                      name="delivery"
                      checked={deliveryMethod === 'express'}
                      onChange={() => handleDeliveryChange('express')}
                    />
                    <div className="option-content">
                      <ion-icon name="flash-outline"></ion-icon>
                      <div>
                        <strong>Express Delivery</strong>
                        <span>2-3 business days</span>
                      </div>
                      <span className="option-price">₹99</span>
                    </div>
                  </label>
                </div>
              </div>
            </div>
          )}

          {currentStep === 3 && (
            <div className="form-step">
              <h2>Payment Method</h2>
              
              <div className="payment-tabs">
                <button
                  className={`payment-tab ${paymentMethod === 'card' ? 'active' : ''}`}
                  onClick={() => handlePaymentMethodChange('card')}
                >
                  <ion-icon name="card-outline"></ion-icon>
                  Card
                </button>
                <button
                  className={`payment-tab ${paymentMethod === 'upi' ? 'active' : ''}`}
                  onClick={() => handlePaymentMethodChange('upi')}
                >
                  <ion-icon name="phone-portrait-outline"></ion-icon>
                  UPI
                </button>
                <button
                  className={`payment-tab ${paymentMethod === 'netbanking' ? 'active' : ''}`}
                  onClick={() => handlePaymentMethodChange('netbanking')}
                >
                  <ion-icon name="business-outline"></ion-icon>
                  Net Banking
                </button>
                <button
                  className={`payment-tab ${paymentMethod === 'cod' ? 'active' : ''}`}
                  onClick={() => handlePaymentMethodChange('cod')}
                >
                  <ion-icon name="cash-outline"></ion-icon>
                  COD
                </button>
              </div>

              {paymentMethod === 'card' && (
                <div className="payment-form card-payment">
                  <div className="card-preview">
                    <div className={`card-front ${cardType}`}>
                      <div className="card-chip"></div>
                      <div className="card-number">
                        {cardDetails.number || '•••• •••• •••• ••••'}
                      </div>
                      <div className="card-details">
                        <div>
                          <span>CARD HOLDER</span>
                          <p>{cardDetails.name || 'YOUR NAME'}</p>
                        </div>
                        <div>
                          <span>EXPIRES</span>
                          <p>{cardDetails.expiry || 'MM/YY'}</p>
                        </div>
                      </div>
                      <div className="card-logo">
                        {cardType === 'visa' && <span>VISA</span>}
                        {cardType === 'mastercard' && <span>MC</span>}
                        {cardType === 'amex' && <span>AMEX</span>}
                      </div>
                    </div>
                  </div>

                  <div className="form-group">
                    <label>Card Number</label>
                    <input
                      type="text"
                      name="number"
                      value={cardDetails.number}
                      onChange={handleCardInputChange}
                      placeholder="1234 5678 9012 3456"
                      maxLength={19}
                    />
                  </div>

                  <div className="form-group">
                    <label>Cardholder Name</label>
                    <input
                      type="text"
                      name="name"
                      value={cardDetails.name}
                      onChange={handleCardInputChange}
                      placeholder="JOHN DOE"
                    />
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label>Expiry Date</label>
                      <input
                        type="text"
                        name="expiry"
                        value={cardDetails.expiry}
                        onChange={handleCardInputChange}
                        placeholder="MM/YY"
                        maxLength={5}
                      />
                    </div>
                    <div className="form-group">
                      <label>CVV</label>
                      <input
                        type="password"
                        name="cvv"
                        value={cardDetails.cvv}
                        onChange={handleCardInputChange}
                        placeholder="•••"
                        maxLength={4}
                      />
                    </div>
                  </div>
                </div>
              )}

              {paymentMethod === 'upi' && (
                <div className="payment-form upi-payment">
                  <div className="form-group">
                    <label>UPI ID</label>
                    <input
                      type="text"
                      value={upiId}
                      onChange={(e) => setUpiId(e.target.value)}
                      placeholder="yourname@upi"
                    />
                  </div>
                </div>
              )}

              {paymentMethod === 'netbanking' && (
                <div className="payment-form netbanking-payment">
                  <div className="bank-list">
                    {['HDFC Bank', 'ICICI Bank', 'State Bank', 'Axis Bank', 'Kotak Bank'].map((bank) => (
                      <label key={bank} className="bank-option">
                        <input type="radio" name="bank" />
                        <span>{bank}</span>
                      </label>
                    ))}
                  </div>
                </div>
              )}

              {paymentMethod === 'cod' && (
                <div className="payment-form cod-payment">
                  <div className="cod-info">
                    <ion-icon name="information-circle"></ion-icon>
                    <p>Pay with cash when the order is delivered to your doorstep.</p>
                  </div>
                </div>
              )}

              <div className="secure-payment-badges">
                <div className="secure-badge">
                  <ion-icon name="lock-closed"></ion-icon>
                  <span>256-bit Encryption</span>
                </div>
                <div className="secure-badge">
                  <ion-icon name="shield-checkmark"></ion-icon>
                  <span>SSL Secured</span>
                </div>
              </div>
            </div>
          )}

          {currentStep === 4 && (
            <div className="form-step">
              <h2>Order Review</h2>
              
              <div className="review-sections">
                <div className="review-section">
                  <div className="section-header">
                    <h3>
                      <ion-icon name="location-outline"></ion-icon>
                      Shipping Address
                    </h3>
                    <button onClick={() => setCurrentStep(2)}>Edit</button>
                  </div>
                  <p>{shippingAddress.fullName}</p>
                  <p>{shippingAddress.address}</p>
                  <p>{shippingAddress.city}, {shippingAddress.state} - {shippingAddress.pincode}</p>
                  <p>{shippingAddress.phone} | {shippingAddress.email}</p>
                </div>

                <div className="review-section">
                  <div className="section-header">
                    <h3>
                      <ion-icon name="cube-outline"></ion-icon>
                      Delivery Method
                    </h3>
                    <button onClick={() => setCurrentStep(2)}>Edit</button>
                  </div>
                  <p>{deliveryMethod === 'express' ? 'Express Delivery (2-3 days)' : 'Standard Delivery (5-7 days)'}</p>
                </div>

                <div className="review-section">
                  <div className="section-header">
                    <h3>
                      <ion-icon name="card-outline"></ion-icon>
                      Payment Method
                    </h3>
                    <button onClick={() => setCurrentStep(3)}>Edit</button>
                  </div>
                  <p>
                    {paymentMethod === 'card' && `Card ending in ${cardDetails.number.slice(-4)}`}
                    {paymentMethod === 'upi' && `UPI: ${upiId}`}
                    {paymentMethod === 'netbanking' && 'Net Banking'}
                    {paymentMethod === 'cod' && 'Cash on Delivery'}
                  </p>
                </div>

                <div className="review-section">
                  <div className="section-header">
                    <h3>
                      <ion-icon name="cart-outline"></ion-icon>
                      Order Items ({cartItems.length})
                    </h3>
                    <button onClick={() => setCurrentStep(1)}>Edit</button>
                  </div>
                  <div className="review-items">
                    {cartItems.map((item) => (
                      <div key={`${item.id}-${item.size}`} className="review-item-line">
                        <span>{item.name} (Size: {item.size}) x {item.quantity}</span>
                        <span>₹{(item.price * item.quantity).toLocaleString('en-IN')}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          <div className="form-navigation">
            {currentStep > 1 && (
              <button className="prev-btn" onClick={handlePrevStep}>
                <ion-icon name="arrow-back"></ion-icon>
                Back
              </button>
            )}
            
            {currentStep < 4 ? (
              <button className="next-btn" onClick={handleNextStep}>
                Continue
                <ion-icon name="arrow-forward"></ion-icon>
              </button>
            ) : (
              <button className="place-order-btn" onClick={handlePlaceOrder} disabled={isProcessing}>
                {isProcessing ? (
                  <>
                    <span className="spinner"></span>
                    Processing...
                  </>
                ) : (
                  <>
                    <ion-icon name="checkmark-circle"></ion-icon>
                    Place Order
                  </>
                )}
              </button>
            )}
          </div>
        </div>

        <div className="checkout-summary-section">
          <div className="order-summary-card">
            <h2>Order Summary</h2>
            
            <div className="summary-items">
              {cartItems.map((item) => (
                <div key={`${item.id}-${item.size}`} className="summary-item">
                  <div className="item-image">
                    <img src={item.image} alt={item.name} />
                    <span className="item-qty">{item.quantity}</span>
                  </div>
                  <div className="item-info">
                    <h4>{item.name}</h4>
                    <span>Size: {item.size}</span>
                  </div>
                  <span className="item-price">₹{(item.price * item.quantity).toLocaleString('en-IN')}</span>
                </div>
              ))}
            </div>

            <div className="promo-section">
              <button className="promo-toggle" onClick={() => setShowPromo(!showPromo)}>
                <ion-icon name="pricetag-outline"></ion-icon>
                {promoCode ? `${promoCode} Applied` : 'Have Promo Code?'}
              </button>
              
              {showPromo && !promoCode && (
                <div className="promo-input">
                  <input
                    type="text"
                    placeholder="Enter code"
                    value={promoInput}
                    onChange={(e) => setPromoInput(e.target.value.toUpperCase())}
                  />
                  <button>Apply</button>
                </div>
              )}
            </div>

            <div className="summary-details">
              <div className="summary-row">
                <span>Subtotal</span>
                <span>₹{getSubtotal().toLocaleString('en-IN')}</span>
              </div>
              
              {discount > 0 && (
                <div className="summary-row discount">
                  <span>Discount</span>
                  <span>-₹{getDiscountAmount().toLocaleString('en-IN')}</span>
                </div>
              )}
              
              <div className="summary-row">
                <span>Shipping</span>
                <span>{getShippingCost() === 0 ? 'FREE' : `₹${getShippingCost()}`}</span>
              </div>
              
              <div className="summary-row">
                <span>Tax (12%)</span>
                <span>₹{getTax().toLocaleString('en-IN')}</span>
              </div>
              
              <div className="summary-divider"></div>
              
              <div className="summary-row total">
                <span>Total</span>
                <span>₹{Math.round(animatedTotal).toLocaleString('en-IN')}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {isProcessing && (
        <div className="processing-overlay">
          <div className="processing-content">
            <div className="processing-spinner"></div>
            <h3>Processing your secure payment...</h3>
            <p>Please don't close this window</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Checkout;
