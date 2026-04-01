// contexts/CartContext.jsx
import React, { createContext, useState, useContext, useCallback } from 'react';

// Cria o contexto com valor padrão undefined
const CartContext = createContext(undefined);

// Hook personalizado com verificação de erro
export const useCart = () => {
  const context = useContext(CartContext);
  
  if (context === undefined) {
    console.error('ERRO: useCart foi chamado fora do CartProvider!');
    console.error('Certifique-se de que CartProvider envolve o componente na árvore React.');
    
    // Retorna um objeto mock para não quebrar a aplicação
    return {
      cartItems: [],
      isCartOpen: false,
      setIsCartOpen: () => console.warn('setIsCartOpen não disponível - fora do provider'),
      addToCart: () => console.warn('addToCart não disponível - fora do provider'),
      removeFromCart: () => {},
      updateQuantity: () => {},
      clearCart: () => {},
      cartCount: 0,
      cartTotal: 0
    };
  }
  
  return context;
};

// Provider do carrinho
export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Adicionar item ao carrinho
  const addToCart = useCallback((product) => {
    console.log('Adicionando ao carrinho:', product);
    
    setCartItems(prevItems => {
      const existingItem = prevItems.find(item => item.id === product.id);
      
      if (existingItem) {
        const updated = prevItems.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
        console.log('Carrinho atualizado (quantidade):', updated);
        return updated;
      }
      
      const newItems = [...prevItems, { ...product, quantity: 1 }];
      console.log('Carrinho atualizado (novo item):', newItems);
      return newItems;
    });
    
    // Abre o carrinho automaticamente
    setIsCartOpen(true);
  }, []);

  // Remover item do carrinho
  const removeFromCart = useCallback((productId) => {
    setCartItems(prevItems => prevItems.filter(item => item.id !== productId));
  }, []);

  // Atualizar quantidade
  const updateQuantity = useCallback((productId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    
    setCartItems(prevItems =>
      prevItems.map(item =>
        item.id === productId ? { ...item, quantity } : item
      )
    );
  }, [removeFromCart]);

  // Limpar carrinho
  const clearCart = useCallback(() => {
    setCartItems([]);
  }, []);

  // Calcular totais
  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);
  const cartTotal = cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);

  const value = {
    cartItems,
    isCartOpen,
    setIsCartOpen,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    cartCount,
    cartTotal
  };

  console.log('CartProvider renderizando. Estado atual:', { cartCount, cartItems });

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
};