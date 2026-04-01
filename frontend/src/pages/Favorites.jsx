// pages/Favorites.jsx
import { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Link } from 'react-router-dom';
import '../styles/Favorites.css';

const Favorites = () => {
  const { user } = useAuth();
  const [favorites, setFavorites] = useState([]);
  const [activeTab, setActiveTab] = useState('all'); // all | products | moments | news

  useEffect(() => {
    fetchFavorites();
  }, []);

  const fetchFavorites = async () => {
    try {
      const response = await fetch('/api/favorites', {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      });
      const data = await response.json();
      setFavorites(data);
    } catch (error) {
      console.error('Erro ao carregar favoritos:', error);
    }
  };

  const removeFavorite = async (id) => {
    try {
      await fetch(`/api/favorites/${id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      });
      setFavorites(favorites.filter(f => f.id !== id));
    } catch (error) {
      console.error('Erro ao remover:', error);
    }
  };

  const filteredFavorites = activeTab === 'all' 
    ? favorites 
    : favorites.filter(f => f.type === activeTab);

  const tabs = [
    { id: 'all', label: 'Todos', icon: '⭐' },
    { id: 'products', label: 'Produtos', icon: '👕' },
    { id: 'moments', label: 'Momentos', icon: '🏆' },
    { id: 'news', label: 'Notícias', icon: '📰' }
  ];

  return (
    <div className="favorites-container">
      <div className="favorites-header">
        <h1>❤️ Meus Favoritos</h1>
        <p>Sua coleção pessoal do legado Senna</p>
      </div>

      <div className="tabs">
        {tabs.map(tab => (
          <button
            key={tab.id}
            className={`tab ${activeTab === tab.id ? 'active' : ''}`}
            onClick={() => setActiveTab(tab.id)}
          >
            <span>{tab.icon}</span>
            {tab.label}
          </button>
        ))}
      </div>

      {filteredFavorites.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">💛</div>
          <h3>Coleção vazia</h3>
          <p>Explore e salve seus momentos favoritos do Senna!</p>
          <Link to="/galeria" className="btn-explore">Ver Galeria</Link>
        </div>
      ) : (
        <div className="favorites-grid">
          {filteredFavorites.map(item => (
            <div key={item.id} className="favorite-card">
              <button 
                className="btn-remove"
                onClick={() => removeFavorite(item.id)}
                title="Remover dos favoritos"
              >
                ✕
              </button>
              
              <div className="card-image">
                <img src={item.image} alt={item.title} />
                <span className="type-badge">{item.type}</span>
              </div>
              
              <div className="card-content">
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                
                {item.type === 'products' && (
                  <span className="price">R$ {item.price}</span>
                )}
                
                {item.type === 'moments' && (
                  <span className="year">{item.year}</span>
                )}
                
                <Link to={item.link} className="btn-view">
                  Ver {item.type === 'products' ? 'Produto' : 'Detalhes'}
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Favorites;