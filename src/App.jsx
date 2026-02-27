import React from 'react'
import { AuthProvider, useAuth } from './context/AuthContext'
import { CartProvider } from './context/CartContext'
import Header from './components/Header/Header'
import Hero from './components/Hero/Hero'
import About from './components/About/About'
import ProductsTab from './components/Products/ProductsTab'
import Features from './components/Features/Features'
import Footer from './components/Footer/Footer'
import Auth from './components/Auth/Auth'
import Cart from './components/Cart/Cart'
import Checkout from './components/Checkout/Checkout'
import Profile from './components/Profile/Profile'
import ProductDetail from './components/ProductDetail/ProductDetail'

const AppContent = () => {
  const { isAuthenticated, isLoading } = useAuth();

  // Get current path from window location
  const path = window.location.pathname;
  const searchParams = new URLSearchParams(window.location.search);
  const productId = searchParams.get('id');
  const isProductPage = path === '/product' && productId;

  // Show nothing while checking auth state
  if (isLoading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
        <div className="loading-spinner"></div>
      </div>
    );
  }

  // Show product detail page (accessible without login)
  if (isProductPage) {
    return (
      <>
        <Header />
        <ProductDetail />
        <Footer />
      </>
    );
  }

  // Show profile page if on /profile route (requires authentication)
  if (path === '/profile') {
    if (!isAuthenticated) {
      return <Auth />;
    }
    return (
      <>
        <Header />
        <Profile />
        <Footer />
      </>
    );
  }

  // Show cart page if on /cart route (requires authentication)
  if (path === '/cart') {
    if (!isAuthenticated) {
      return <Auth />;
    }
    return (
      <>
        <Header />
        <Cart />
        <Footer />
      </>
    );
  }

  // Show checkout page if on /checkout route (requires authentication)
  if (path === '/checkout') {
    if (!isAuthenticated) {
      return <Auth />;
    }
    return (
      <>
        <Header />
        <Checkout />
        <Footer />
      </>
    );
  }

  // Default: show main store (accessible without login)
  return (
    <div>
      <Header />
      <Hero />
      <About />
      <ProductsTab />
      <Features />
      <Footer />
    </div>
  )
}

const App = () => {
  return (
    <AuthProvider>
      <CartProvider>
        <AppContent />
      </CartProvider>
    </AuthProvider>
  )
}

export default App
