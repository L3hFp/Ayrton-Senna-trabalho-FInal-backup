// pages/Profile.jsx
import { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import '../styles/Profile.css';


const Profile = () => {
  const { user, logout } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    bio: '',
    favoriteTrack: '',
    sennaMemory: ''
  });

  useEffect(() => {
    if (user) {
      setFormData({
        name: user.name || '',
        email: user.email || '',
        bio: user.bio || '',
        favoriteTrack: user.favoriteTrack || '',
        sennaMemory: user.sennaMemory || ''
      });
    }
  }, [user]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    // Chamar sua API para atualizar
    try {
      const response = await fetch('/api/users/profile', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify(formData)
      });
      
      if (response.ok) {
        setIsEditing(false);
        // Atualizar context/localStorage se necessário
      }
    } catch (error) {
      console.error('Erro ao atualizar:', error);
    }
  };

  if (!user) return <div className="loading">Carregando...</div>;

  return (
    <div className="profile-container">
      {/* Header estilo capacete Senna */}
      <div className="profile-header">
        <div className="helmet-stripe yellow"></div>
        <div className="helmet-stripe green"></div>
        <div className="profile-avatar">
          {user.name?.charAt(0).toUpperCase()}
        </div>
        <h1>{user.name}</h1>
        <p className="member-since">Membro desde {new Date(user.createdAt).getFullYear()}</p>
      </div>

      <div className="profile-content">
        {!isEditing ? (
          <div className="profile-info">
            <div className="info-grid">
              <div className="info-item">
                <span className="label">Email</span>
                <span className="value">{user.email}</span>
              </div>
              <div className="info-item">
                <span className="label">Pista Favorita</span>
                <span className="value">{user.favoriteTrack || 'Não definida'}</span>
              </div>
              <div className="info-item full-width">
                <span className="label">Memória do Senna</span>
                <p className="value memory">{user.sennaMemory || 'Compartilhe sua memória favorita...'}</p>
              </div>
            </div>
            
            <div className="profile-actions">
              <button className="btn-edit" onClick={() => setIsEditing(true)}>
                Editar Perfil
              </button>
              <button className="btn-logout" onClick={logout}>
                Sair da Conta
              </button>
            </div>
          </div>
        ) : (
          <form className="profile-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Nome</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
              />
            </div>
            
            <div className="form-group">
              <label>Email</label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
              />
            </div>

            <div className="form-group">
              <label>Pista Favorita do Senna</label>
              <select
                value={formData.favoriteTrack}
                onChange={(e) => setFormData({...formData, favoriteTrack: e.target.value})}
              >
                <option value="">Selecione...</option>
                <option value="Interlagos">Interlagos 🇧🇷</option>
                <option value="Monaco">Mônaco 🇲🇨</option>
                <option value="Suzuka">Suzuka 🇯🇵</option>
                <option value="Imola">Imola 🇮🇹</option>
                <option value="Spa">Spa-Francorchamps 🇧🇪</option>
              </select>
            </div>

            <div className="form-group">
              <label>Sua Memória do Senna</label>
              <textarea
                rows="4"
                placeholder="Qual seu momento favorito do Ayrton?"
                value={formData.sennaMemory}
                onChange={(e) => setFormData({...formData, sennaMemory: e.target.value})}
              />
            </div>

            <div className="form-actions">
              <button type="submit" className="btn-save">Salvar</button>
              <button 
                type="button" 
                className="btn-cancel"
                onClick={() => setIsEditing(false)}
              >
                Cancelar
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

export default Profile;