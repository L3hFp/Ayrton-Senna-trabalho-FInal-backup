// components/Cart.jsx
import React from 'react';
import { useCart } from '../contexts/CartContext';
import { useNavigate } from 'react-router-dom';

const Cart = () => {
  const navigate = useNavigate();
  const { 
    cartItems, 
    isCartOpen, 
    setIsCartOpen, 
    removeFromCart, 
    updateQuantity,
    clearCart,
    cartTotal,
    cartCount
  } = useCart();

  console.log('Cart component renderizando:', { isCartOpen, cartItems, cartCount });

  const handleClose = () => {
    setIsCartOpen(false);
  };

  const handleCheckout = () => {
    alert('Redirecionando para checkout...');
  };

  const goToStore = () => {
    setIsCartOpen(false);
    navigate('/store');
  };

  if (!isCartOpen) {
    console.log('Carrinho fechado, não renderizando');
    return null;
  }

  return (
    <>
      <div 
        className="cart-overlay" 
        onClick={handleClose}
        style={{
          position: 'fixed',
          inset: 0,
          background: 'rgba(0, 0, 0, 0.7)',
          backdropFilter: 'blur(5px)',
          zIndex: 1999,
          animation: 'fadeIn 0.3s ease'
        }}
      ></div>
      
      <div 
        className="cart-drawer"
        style={{
          position: 'fixed',
          top: 0,
          right: 0,
          width: '100%',
          maxWidth: '480px',
          height: '100vh',
          background: 'linear-gradient(180deg, #0a0a0a 0%, #111 100%)',
          borderLeft: '1px solid rgba(255, 215, 0, 0.2)',
          zIndex: 2000,
          display: 'flex',
          flexDirection: 'column',
          animation: 'slideIn 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
          boxShadow: '-10px 0 40px rgba(0, 0, 0, 0.8)'
        }}
      >
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '30px',
          borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
          background: 'rgba(0, 0, 0, 0.3)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#ffd700" strokeWidth="2">
              <path d="M9 22a1 1 0 1 0 0-2 1 1 0 0 0 0 2z"/>
              <path d="M20 22a1 1 0 1 0 0-2 1 1 0 0 0 0 2z"/>
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
            </svg>
            <h2 style={{ 
              fontSize: '1.5rem', 
              fontWeight: 700, 
              color: '#fff', 
              letterSpacing: '2px',
              textTransform: 'uppercase',
              margin: 0
            }}>
              Seu Carrinho
            </h2>
            <span style={{
              background: '#009c3b',
              color: '#fff',
              width: '28px',
              height: '28px',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '0.85rem',
              fontWeight: 900,
              border: '2px solid #0a0a0a'
            }}>
              {cartCount}
            </span>
          </div>
          
          <button 
            onClick={handleClose}
            style={{
              width: '40px',
              height: '40px',
              background: 'rgba(255, 255, 255, 0.1)',
              border: 'none',
              borderRadius: '50%',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#fff',
              transition: 'all 0.3s ease'
            }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18"/>
              <line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        </div>

        <div style={{ flex: 1, overflowY: 'auto', padding: '20px 30px' }}>
          {cartItems.length === 0 ? (
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              height: '100%',
              textAlign: 'center',
              gap: '20px'
            }}>
              <div style={{ width: '120px', height: '120px', color: 'rgba(255, 255, 255, 0.2)' }}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M9 22a1 1 0 1 0 0-2 1 1 0 0 0 0 2z"/>
                  <path d="M20 22a1 1 0 1 0 0-2 1 1 0 0 0 0 2z"/>
                  <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
                  <line x1="8" y1="11" x2="16" y2="11" strokeDasharray="4 4"/>
                </svg>
              </div>
              <h3 style={{ color: '#fff', fontSize: '1.5rem', margin: 0 }}>Seu carrinho está vazio</h3>
              <p style={{ color: 'rgba(255, 255, 255, 0.6)', fontSize: '1rem', maxWidth: '300px', lineHeight: 1.6 }}>
                Explore nossa loja e leve um pedacinho do legado Senna para casa.
              </p>
              <button 
                onClick={goToStore}
                style={{
                  padding: '15px 40px',
                  background: 'linear-gradient(135deg, #009c3b 0%, #007a2f 100%)',
                  border: 'none',
                  borderRadius: '8px',
                  color: '#fff',
                  fontSize: '1rem',
                  fontWeight: 700,
                  letterSpacing: '2px',
                  textTransform: 'uppercase',
                  cursor: 'pointer',
                  boxShadow: '0 5px 20px rgba(0, 156, 59, 0.3)',
                  transition: 'all 0.3s ease'
                }}
              >
                Ir para a Loja
              </button>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              {cartItems.map((item) => (
                <div 
                  key={item.id}
                  style={{
                    display: 'flex',
                    gap: '15px',
                    padding: '20px 0',
                    borderBottom: '1px solid rgba(255, 255, 255, 0.1)'
                  }}
                >
                  <div style={{
                    width: '80px',
                    height: '80px',
                    background: 'rgba(255, 255, 255, 0.05)',
                    borderRadius: '8px',
                    overflow: 'hidden',
                    border: '1px solid rgba(255, 215, 0, 0.1)',
                    flexShrink: 0
                  }}>
                    <img 
                      src={item.image} 
                      alt={item.name} 
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                  </div>
                  
                  <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                    <h4 style={{ color: '#fff', fontSize: '1rem', fontWeight: 600, margin: '0 0 5px 0' }}>
                      {item.name}
                    </h4>
                    <p style={{ color: '#009c3b', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '1px', margin: '0 0 8px 0' }}>
                      {item.category}
                    </p>
                    <span style={{ color: '#ffd700', fontSize: '1.1rem', fontWeight: 700 }}>
                      R$ {item.price.toFixed(2)}
                    </span>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', justifyContent: 'space-between' }}>
                    <div style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px',
                      background: 'rgba(255, 255, 255, 0.05)',
                      borderRadius: '25px',
                      padding: '5px'
                    }}>
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        style={{
                          width: '28px',
                          height: '28px',
                          borderRadius: '50%',
                          border: 'none',
                          background: 'rgba(255, 255, 255, 0.1)',
                          color: '#fff',
                          fontSize: '1.2rem',
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontWeight: 700
                        }}
                      >
                        −
                      </button>
                      <span style={{ color: '#fff', fontWeight: 700, fontSize: '0.95rem', minWidth: '20px', textAlign: 'center' }}>
                        {item.quantity}
                      </span>
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        style={{
                          width: '28px',
                          height: '28px',
                          borderRadius: '50%',
                          border: 'none',
                          background: 'rgba(255, 255, 255, 0.1)',
                          color: '#fff',
                          fontSize: '1.2rem',
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontWeight: 700
                        }}
                      >
                        +
                      </button>
                    </div>
                    
                    <button 
                      onClick={() => removeFromCart(item.id)}
                      style={{
                        background: 'transparent',
                        border: 'none',
                        color: 'rgba(255, 68, 68, 0.8)',
                        cursor: 'pointer',
                        fontSize: '0.85rem',
                        textDecoration: 'underline'
                      }}
                    >
                      Remover
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {cartItems.length > 0 && (
          <div style={{
            padding: '30px',
            background: 'rgba(0, 0, 0, 0.5)',
            borderTop: '1px solid rgba(255, 215, 0, 0.2)'
          }}>
            <div style={{ marginBottom: '25px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px', color: 'rgba(255, 255, 255, 0.7)' }}>
                <span>Subtotal</span>
                <span>R$ {cartTotal.toFixed(2)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '15px', color: 'rgba(255, 255, 255, 0.7)' }}>
                <span>Frete</span>
                <span style={{ color: '#009c3b', fontWeight: 600 }}>Grátis</span>
              </div>
              <div style={{ 
                display: 'flex', 
                justifyContent: 'space-between', 
                paddingTop: '15px',
                borderTop: '1px solid rgba(255, 255, 255, 0.1)',
                fontSize: '1.2rem',
                fontWeight: 700,
                color: '#fff'
              }}>
                <span>Total</span>
                <span style={{ color: '#ffd700', fontSize: '1.4rem' }}>R$ {cartTotal.toFixed(2)}</span>
              </div>
            </div>

            <button 
              onClick={handleCheckout}
              style={{
                width: '100%',
                padding: '18px',
                background: 'linear-gradient(135deg, #ffd700 0%, #ccac00 100%)',
                border: 'none',
                borderRadius: '8px',
                color: '#0a0a0a',
                fontSize: '1.1rem',
                fontWeight: 800,
                letterSpacing: '2px',
                textTransform: 'uppercase',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '10px',
                boxShadow: '0 5px 20px rgba(255, 215, 0, 0.3)',
                marginBottom: '12px'
              }}
            >
              Finalizar Compra
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </button>
            
            <button 
              onClick={clearCart}
              style={{
                width: '100%',
                padding: '12px',
                background: 'transparent',
                border: '1px solid rgba(255, 68, 68, 0.3)',
                borderRadius: '8px',
                color: 'rgba(255, 68, 68, 0.8)',
                fontSize: '0.9rem',
                fontWeight: 600,
                cursor: 'pointer',
                marginBottom: '12px'
              }}
            >
              Limpar Carrinho
            </button>
            
            <button 
              onClick={goToStore}
              style={{
                width: '100%',
                padding: '12px',
                background: 'transparent',
                border: 'none',
                color: 'rgba(255, 255, 255, 0.5)',
                fontSize: '0.9rem',
                fontWeight: 500,
                cursor: 'pointer',
                textDecoration: 'underline',
                textUnderlineOffset: '4px'
              }}
            >
              Continuar Comprando
            </button>
          </div>
        )}
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slideIn {
          from { transform: translateX(100%); }
          to { transform: translateX(0); }
        }
      `}</style>
    </>
  );
};

export default Cart;