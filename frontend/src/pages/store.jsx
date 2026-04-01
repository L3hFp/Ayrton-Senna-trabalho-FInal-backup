// pages/store.jsx
import React, { useState, useEffect } from 'react';
import { useCart } from '../contexts/CartContext'; // 🔥 Importar o contexto global
import '../styles/store.css';

const products = [
  {
    id: 1,
    name: "Capacete Réplica 1991",
    price: 2899.90,
    category: "Capacetes",
    image: "https://kimi-web-img.moonshot.cn/img/www.f1authentics.com/a9fc2a1638806879e60c5d592f6df01c9e5d800d.jpg",
    description: "Réplica oficial escala 1:1 do capacete icônico",
    badge: "Edição Limitada",
    details: {
      escala: "1:1 (Tamanho Real)",
      material: "Fibra de carbono e Kevlar",
      edicao: "500 unidades mundiais",
      licenca: "Oficial F1 Authentics",
      inclui: "Base de exibição, certificado de autenticidade, caixa colecionador"
    },
    specs: ["Peso: 1.4kg", "Visor removível", "Interior em couro"]
  },
  {
    id: 2,
    name: "McLaren MP4/6 1991",
    price: 1299.90,
    category: "Modelos",
    image: "https://kimi-web-img.moonshot.cn/img/www.amalgamcollection.com/edc3f2a68cf69e8df3fe1444d4aa2ec2decf6716.jpg",
    description: "Modelo campeão mundial escala 1:18",
    badge: "Mais Vendido",
    details: {
      escala: "1:18",
      material: "Resina de alta qualidade",
      edicao: "Produção limitada",
      licenca: "Licença oficial McLaren",
      inclui: "Case de acrílico, base personalizada"
    },
    specs: ["Comprimento: 25cm", "Rodas funcionais", "Detalhes em metal cromado"]
  },
  {
    id: 3,
    name: "Luvas Racing Oficiais",
    price: 549.90,
    category: "Acessórios",
    image: "https://kimi-web-img.moonshot.cn/img/minus273.biz/7594fef2e503fa8c388f57da3fc56833ea1dfb38.jpg",
    description: "Réplica das luvas usadas em 1990-1991",
    badge: "Novo",
    details: {
      escala: "Tamanho único (ajustável)",
      material: "Couro sintético premium, Nomex",
      edicao: "Coleção 2024",
      licenca: "Ayrton Senna Institute",
      inclui: "Embalagem oficial, cartão de autenticidade"
    },
    specs: ["Palmilha antiderrapante", "Respirável", "Ajuste de pulso em velcro"]
  },
  {
    id: 4,
    name: "Camiseta Legacy Vermelha",
    price: 189.90,
    category: "Vestuário",
    image: "https://kimi-web-img.moonshot.cn/img/fueler.store/4deea38f13abdce675733ef11d4810ecbe68d518.jpg",
    description: "Edição especial 30 anos do tricampeonato",
    badge: "Exclusivo",
    details: {
      escala: "P ao XGG",
      material: "100% Algodão orgânico",
      edicao: "Edição comemorativa",
      licenca: "Oficial Senna Brands",
      inclui: "Tag de autenticidade, embalagem especial"
    },
    specs: ["Estampa em serigrafia", "Lavagem especial", "Corte slim fit"]
  },
  {
    id: 5,
    name: "Pôster Artístico 1988",
    price: 249.90,
    category: "Arte",
    image: "https://kimi-web-img.moonshot.cn/img/m.media-amazon.com/4013bdc3ee21a76a8f76f2c6a5e49027edd9754d.jpg",
    description: "Arte oficial limitada 1000 unidades",
    badge: "Colecionador",
    details: {
      escala: "60x90cm",
      material: "Papel fotográfico 170gsm",
      edicao: "1000 unidades numeradas",
      licenca: "Arte oficial Senna",
      inclui: "Certificado de autenticidade, tubo de proteção"
    },
    specs: ["Acabamento gloss", "Resistente à UV", "Pronto para moldura"]
  },
  {
    id: 6,
    name: "Capacete Réplica 1990",
    price: 3299.90,
    category: "Capacetes",
    image: "https://kimi-web-img.moonshot.cn/img/www-cmhelmets-com.exactdn.com/bdce5438a3ee17f39c48e5c199c9d759cd1bc7c0.jpg",
    description: "Versão comemorativa 20 anos",
    badge: "Premium",
    details: {
      escala: "1:1 (Tamanho Real)",
      material: "Fibra de vidro e resina",
      edicao: "Edição comemorativa limitada",
      licenca: "CM Helmets Official",
      inclui: "Viseira fumê extra, base de madeira, certificado"
    },
    specs: ["Pintura manual", "Interior removível", "Fivela original Bell"]
  },
  {
    id: 7,
    name: "Camiseta Gráfica 12",
    price: 159.90,
    category: "Vestuário",
    image: "https://kimi-web-img.moonshot.cn/img/images.footballfanatics.com/d5513e467eaef4ef1a7ecc3008975b77668148c6.jpg",
    description: "Design número 12 Lotus JPS",
    badge: "Clássico",
    details: {
      escala: "P ao XGG",
      material: "Algodão penteado 180g",
      edicao: "Coleção clássica permanente",
      licenca: "Team Lotus Official",
      inclui: "Tag de coleção, embalagem"
    },
    specs: ["Estampa vintage", "Gola reforçada", "Prensagem dupla"]
  },
  {
    id: 8,
    name: "McLaren MP4/4 1988",
    price: 1499.90,
    category: "Modelos",
    image: "https://kimi-web-img.moonshot.cn/img/silodrome.com/5347ff8aed551dc61b612c43cdbf541be00eb84e.jpg",
    description: "Primeiro título mundial - Monza",
    badge: "Histórico",
    details: {
      escala: "1:18",
      material: "Resina premium com detalhes em metal",
      edicao: "Edição GP da Itália 1988",
      licenca: "Minichamps Official",
      inclui: "Base com placa, case de proteção"
    },
    specs: ["16 vitórias na temporada", "Detalhes do cockpit", "Pneus de época"]
  },
  {
    id: 9,
    name: "Williams FW16 1994",
    price: 1899.90,
    category: "Modelos",
    image: "https://kimi-web-img.moonshot.cn/img/cdn.ck-modelcars.de/369362ed77b0c3586b99c7cf7b2f7c8895fc98fc.jpg",
    description: "Última máquina - Pacific GP",
    badge: "Raro",
    details: {
      escala: "1:18",
      material: "Resina de colecionador",
      edicao: "Extremamente limitada",
      licenca: "Williams Racing Official",
      inclui: "Base numerada, certificado, caixa especial"
    },
    specs: ["Número 2", "Livery Rothmans", "Edição memorativa"]
  },
  {
    id: 10,
    name: "Toleman TG184 1984",
    price: 999.90,
    category: "Modelos",
    image: "https://kimi-web-img.moonshot.cn/img/formula143.org/10f0a4475901c482695f2a2d6d400bcd32b6461f.jpg",
    description: "Estreia na F1 - GP do Brasil",
    badge: "Lendário",
    details: {
      escala: "1:43",
      material: "Metal die-cast",
      edicao: "Coleção histórica",
      licenca: "Formula 143 Official",
      inclui: "Base com histórico, embalagem colecionador"
    },
    specs: ["Primeira corrida", "Livery Candy/Magirus", "Detalhes precisos"]
  },
  {
    id: 11,
    name: "Relógio TAG Heuer Senna",
    price: 12500.00,
    category: "Acessórios",
    image: "https://kimi-web-img.moonshot.cn/img/magazine.tagheuer.com/bec47df176d44ff9f4e8f6ab6c50a9c157fcf2c9.jpg",
    description: "Edição limitada Senna Heritage",
    badge: "Luxo",
    details: {
      escala: "Caixa 44mm",
      material: "Aço inoxidável, vidro safira",
      edicao: "500 peças mundiais",
      licenca: "TAG Heuer Official",
      inclui: "Caixa luxo, certificado, manual, 2 anos garantia"
    },
    specs: ["Movimento automático", "Resistente 200m", "Pulseira couro"]
  },
  {
    id: 12,
    name: "Jaqueta Racing Team",
    price: 899.90,
    category: "Vestuário",
    image: "https://kimi-web-img.moonshot.cn/img/i.ebayimg.com/75ba368cf06f004a5a88ca54f6bec5dd6fad7fdc.jpg",
    description: "Bomber estilo McLaren 90s",
    badge: "Vintage",
    details: {
      escala: "P ao XGG",
      material: "Nylon impermeável, forro polar",
      edicao: "Coleção retrô",
      licenca: "Senna Brands Official",
      inclui: "Patches bordados, tag de autenticidade"
    },
    specs: ["Bolsos internos", " punhos elásticos", "Estilo anos 90"]
  },
  {
    id: 13,
    name: "Miniatura Capacete Chaveiro",
    price: 89.90,
    category: "Acessórios",
    image: "https://kimi-web-img.moonshot.cn/img/automobilist.com/d1c1e97140ad21ce1160cc0cabcfc91775702845.jpg",
    description: "Escala 1:12 com detalhes fiéis",
    badge: "Popular",
    details: {
      escala: "1:12",
      material: "Metal e resina",
      edicao: "Produção regular",
      licenca: "Official Merchandise",
      inclui: "Argola reforçada, caixinha individual"
    },
    specs: ["Pintura automotiva", "5cm de altura", "Peso: 45g"]
  },
  {
    id: 14,
    name: "Livro 'Ayrton Senna - A Biografia'",
    price: 129.90,
    category: "Arte",
    image: "https://kimi-web-img.moonshot.cn/img/cdn11.bigcommerce.com/1b6ae7f0e1a1298c4b561f84503e3660039b2b91.jpg",
    description: "Edição especial com fotos raras",
    badge: "Best-seller",
    details: {
      escala: "Formato A4",
      material: "Papel couché 150g, capa dura",
      edicao: "3ª edição ampliada",
      licenca: "Editora Globo",
      inclui: "Pôster duplo, marcador de páginas"
    },
    specs: ["320 páginas", "Fotos inéditas", "Entrevistas exclusivas"]
  },
  {
    id: 15,
    name: "Tênis Racing Senna",
    price: 459.90,
    category: "Vestuário",
    image: "https://kimi-web-img.moonshot.cn/img/fr1racewear.com/2ce9682e901d2c388f4bb1ecda4c6af12f1e167f.png",
    description: "Design inspirado nos anos 80-90",
    badge: "Conforto",
    details: {
      escala: "33 ao 44 BR",
      material: "Couro sintético, sola borracha",
      edicao: "Coleção lifestyle",
      licenca: "Senna Footwear",
      inclui: "Caixa especial, 2 pares de cadarços"
    },
    specs: ["Palmilha anatômica", "Respirável", "Design retrô"]
  },
  {
    id: 16,
    name: "Caderno de Anotações Senna",
    price: 59.90,
    category: "Acessórios",
    image: "https://kimi-web-img.moonshot.cn/img/automobilist.com/d1c1e97140ad21ce1160cc0cabcfc91775702845.jpg",
    description: "Capa dura com frases icônicas",
    badge: "Presente",
    details: {
      escala: "A5 (15x21cm)",
      material: "Capa dura laminada, papel 90g",
      edicao: "Coleção stationery",
      licenca: "ASE Licensed Product",
      inclui: "Elástico, fita marcadora, bolso interno"
    },
    specs: ["200 páginas pautadas", "Frases motivacionais", "Acabamento premium"]
  }
];

const Store = () => {
  // 🔥 USA O CONTEXT GLOBAL DO CARRINHO
  const { 
    cartItems, 
    addToCart, 
    removeFromCart, 
    updateQuantity, 
    setIsCartOpen, 
    cartTotal, 
    cartCount 
  } = useCart();

  const [selectedCategory, setSelectedCategory] = useState('Todos');
  const [notification, setNotification] = useState(null);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const categories = ['Todos', ...new Set(products.map(p => p.category))];

  const filteredProducts = selectedCategory === 'Todos'
    ? products
    : products.filter(p => p.category === selectedCategory);

  // 🔥 FUNÇÃO QUE USA O CONTEXT GLOBAL
  const handleAddToCart = (product) => {
    console.log('Adicionando produto:', product);
    addToCart(product);
    showNotification(`${product.name} adicionado ao carrinho!`);
  };

  // 🔥 ABRIR CARRINHO GLOBAL
  const handleBuyNow = (product) => {
    addToCart(product);
    closeModal();
    setIsCartOpen(true); // Abre o drawer do carrinho global
  };

  const openProductModal = (product) => {
    setSelectedProduct(product);
    setIsModalOpen(true);
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedProduct(null);
    document.body.style.overflow = 'unset';
  };

  const showNotification = (msg) => {
    setNotification(msg);
    setTimeout(() => setNotification(null), 3000);
  };

  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') {
        closeModal();
        setIsCartOpen(false);
      }
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [setIsCartOpen]);

  return (
    <div className="senna-store">
      {/* Banner Hero */}
      <section className="hero-banner">
        <div className="hero-content">
          <div className="hero-text">
            <h2>SPEED & PASSION</h2>
            <p>Produtos oficiais do tricampeão</p>
            <button className="hero-btn" onClick={() => document.getElementById('produtos').scrollIntoView({behavior: 'smooth'})}>
              VER COLEÇÃO
            </button>
          </div>
        </div>
        <div className="hero-stripes">
          <div className="stripe green"></div>
          <div className="stripe yellow"></div>
          <div className="stripe blue"></div>
        </div>
      </section>

      {/* Filtros */}
      <section className="filters-section" id="produtos">
        <div className="filters-container">
          {categories.map(cat => (
            <button
              key={cat}
              className={`filter-btn ${selectedCategory === cat ? 'active' : ''}`}
              onClick={() => setSelectedCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Produtos */}
      <section className="products-section">
        <div className="products-grid">
          {filteredProducts.map(product => (
            <div key={product.id} className="product-card">
              <div className="product-image" onClick={() => openProductModal(product)}>
                <img src={product.image} alt={product.name} />
                {product.badge && <span className="product-badge">{product.badge}</span>}
                <div className="product-overlay">
                  <span className="view-details">VER DETALHES</span>
                </div>
              </div>
              <div className="product-info">
                <span className="product-category">{product.category}</span>
                <h3 onClick={() => openProductModal(product)}>{product.name}</h3>
                <p>{product.description}</p>
                <div className="product-price">
                  <span>R$ {product.price.toFixed(2).replace('.', ',')}</span>
                </div>
                {/* 🔥 USA handleAddToCart DO CONTEXT */}
                <button className="add-btn-card" onClick={() => handleAddToCart(product)}>
                  ADICIONAR AO CARRINHO
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="store-footer">
        <div className="footer-content">
          <div className="footer-logo">SENNA STORE</div>
          <p>"O segundo é sempre o primeiro perdedor"</p>
          <div className="footer-stripes">
            <span></span><span></span><span></span>
          </div>
        </div>
      </footer>

      {/* Modal de Produto */}
      {isModalOpen && selectedProduct && (
        <div className="product-modal" onClick={closeModal}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <button className="close-modal" onClick={closeModal}>×</button>
            
            <div className="modal-grid">
              <div className="modal-image">
                <img src={selectedProduct.image} alt={selectedProduct.name} />
                {selectedProduct.badge && (
                  <span className="modal-badge">{selectedProduct.badge}</span>
                )}
              </div>
              
              <div className="modal-details">
                <span className="modal-category">{selectedProduct.category}</span>
                <h2>{selectedProduct.name}</h2>
                <p className="modal-description">{selectedProduct.description}</p>
                
                <div className="price-section">
                  <span className="modal-price">
                    R$ {selectedProduct.price.toFixed(2).replace('.', ',')}
                  </span>
                  <span className="installments">
                    ou 12x de R$ {(selectedProduct.price / 12).toFixed(2).replace('.', ',')}
                  </span>
                </div>

                <div className="product-specs">
                  <h4>Especificações:</h4>
                  <ul>
                    {selectedProduct.specs.map((spec, idx) => (
                      <li key={idx}>✓ {spec}</li>
                    ))}
                  </ul>
                </div>

                <div className="product-details-list">
                  <div className="detail-item">
                    <span>Escala:</span>
                    <strong>{selectedProduct.details.escala}</strong>
                  </div>
                  <div className="detail-item">
                    <span>Material:</span>
                    <strong>{selectedProduct.details.material}</strong>
                  </div>
                  <div className="detail-item">
                    <span>Edição:</span>
                    <strong>{selectedProduct.details.edicao}</strong>
                  </div>
                  <div className="detail-item">
                    <span>Licença:</span>
                    <strong>{selectedProduct.details.licenca}</strong>
                  </div>
                  <div className="detail-item full-width">
                    <span>Inclui:</span>
                    <strong>{selectedProduct.details.inclui}</strong>
                  </div>
                </div>

                <div className="modal-actions">
                  <button 
                    className="add-to-cart-btn"
                    onClick={() => {
                      handleAddToCart(selectedProduct);
                      closeModal();
                    }}
                  >
                    ADICIONAR AO CARRINHO
                  </button>
                  <button className="buy-now-btn" onClick={() => handleBuyNow(selectedProduct)}>
                    COMPRAR AGORA
                  </button>
                </div>

                <div className="shipping-info">
                  <span>🚚 Frete grátis para compras acima de R$ 500,00</span>
                  <span>✓ Produto oficial licenciado</span>
                  <span>↩️ Devolução em até 7 dias</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 🔥 CARRINHO LOCAL REMOVIDO - AGORA USA O GLOBAL (Cart.jsx) */}

      {/* Notificação */}
      {notification && (
        <div className="notification">
          {notification}
        </div>
      )}
    </div>
  );
};

export default Store;