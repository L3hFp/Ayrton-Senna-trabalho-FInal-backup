// pages/Foundation.jsx
import React, { useState } from 'react';
import '../styles/Foundation.css';

const Foundation = () => {
  const [activeTab, setActiveTab] = useState('education');

  const programs = {
    education: {
      title: 'Educação',
      icon: '📚',
      stat: '3.5M',
      label: 'estudantes impactados',
      description: 'Formação de educadores e desenvolvimento de metodologias inovadoras para escolas públicas brasileiras.',
      color: '#009c3b',
      image: 'education'
    },
    health: {
      title: 'Saúde Integral',
      icon: '❤️',
      stat: '850k',
      label: 'atendimentos realizados',
      description: 'Apoio psicológico, nutricional e médico para crianças e famílias em situação de vulnerabilidade.',
      color: '#e74c3c',
      image: 'health'
    },
    sport: {
      title: 'Esporte',
      icon: '⚽',
      stat: '420k',
      label: 'jovens atletas',
      description: 'Programas esportivos como ferramenta de transformação social e desenvolvimento humano.',
      color: '#f39c12',
      image: 'sport'
    },
    culture: {
      title: 'Cultura',
      icon: '🎨',
      stat: '180k',
      label: 'participantes',
      description: 'Acesso à música, arte e expressão cultural para desenvolvimento criativo e cognitivo.',
      color: '#9b59b6',
      image: 'culture'
    }
  };

  const milestones = [
    { year: '1994', event: 'Fundação do Instituto', icon: '🏁' },
    { year: '1997', event: 'Primeira parceria com governo', icon: '🤝' },
    { year: '2003', event: 'Expansão nacional', icon: '🇧🇷' },
    { year: '2010', event: '1 milhão de vidas tocadas', icon: '💚' },
    { year: '2020', event: 'Inovação digital', icon: '💻' },
    { year: '2024', event: '30 anos de legado', icon: '👑' }
  ];

  const current = programs[activeTab];

  return (
    <div className="foundation-page">
      {/* Hero Section */}
      <section className="foundation-hero">
        <div className="hero-pattern"></div>
        <div className="hero-content">
          <div className="institute-logo">
            <div className="logo-circle">
              <span className="logo-initials">IAS</span>
              <div className="logo-ring"></div>
            </div>
          </div>
          <h1 className="hero-title">
            <span className="title-line">INSTITUTO</span>
            <span className="title-highlight">AYRTON SENNA</span>
          </h1>
          <p className="hero-quote">
            "Because I have a lot to do for my country, for the children, for the people."
          </p>
          <div className="hero-signature">— Ayrton Senna, 1994</div>
        </div>
        <div className="hero-visual">
          <div className="senna-silhouette"></div>
          <div className="brazil-glow"></div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="stats-bar">
        <div className="stat-item">
          <span className="stat-number">30+</span>
          <span className="stat-text">Anos de atuação</span>
        </div>
        <div className="stat-divider"></div>
        <div className="stat-item">
          <span className="stat-number">5M+</span>
          <span className="stat-text">Vidas transformadas</span>
        </div>
        <div className="stat-divider"></div>
        <div className="stat-item">
          <span className="stat-number">26</span>
          <span className="stat-text">Estados brasileiros</span>
        </div>
        <div className="stat-divider"></div>
        <div className="stat-item">
          <span className="stat-number">2.5k</span>
          <span className="stat-text">Municípios atendidos</span>
        </div>
      </section>

      {/* Programs Section */}
      <section className="programs-section">
        <div className="section-header">
          <span className="section-tag">Nossos Pilares</span>
          <h2 className="section-title">Programas de Transformação</h2>
        </div>

        <div className="programs-container">
          <div className="programs-tabs">
            {Object.entries(programs).map(([key, program]) => (
              <button
                key={key}
                className={`program-tab ${activeTab === key ? 'active' : ''}`}
                onClick={() => setActiveTab(key)}
                style={{ '--program-color': program.color }}
              >
                <span className="tab-icon">{program.icon}</span>
                <span className="tab-name">{program.title}</span>
                <div className="tab-progress"></div>
              </button>
            ))}
          </div>

          <div className="program-display" style={{ '--active-color': current.color }}>
            <div className="display-visual">
              <div className="visual-circle" style={{ background: current.color }}>
                <span className="visual-icon">{current.icon}</span>
                <div className="visual-rings"></div>
              </div>
            </div>
            
            <div className="display-content">
              <div className="content-header">
                <h3 style={{ color: current.color }}>{current.title}</h3>
                <div className="content-stat">
                  <span className="stat-big">{current.stat}</span>
                  <span className="stat-label">{current.label}</span>
                </div>
              </div>
              <p className="content-desc">{current.description}</p>
              <div className="content-actions">
                <button className="btn-primary" style={{ background: current.color }}>
                  Saiba mais
                </button>
                <button className="btn-secondary">Doar agora</button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="timeline-section">
        <div className="section-header light">
          <span className="section-tag">Nossa História</span>
          <h2 className="section-title">Linha do Tempo</h2>
        </div>
        
        <div className="timeline-track">
          {milestones.map((item, index) => (
            <div key={index} className="timeline-node">
              <div className="node-marker">
                <span className="marker-icon">{item.icon}</span>
                <div className="marker-pulse"></div>
              </div>
              <div className="node-content">
                <span className="node-year">{item.year}</span>
                <span className="node-event">{item.event}</span>
              </div>
              {index < milestones.length - 1 && <div className="node-connector"></div>}
            </div>
          ))}
        </div>
      </section>

      {/* Impact Section */}
      <section className="impact-section">
        <div className="impact-grid">
          <div className="impact-card large">
            <div className="card-icon">🎯</div>
            <h3>Missão</h3>
            <p>Desenvolver o pot humano de crianças e jovens brasileiros através da educação integral.</p>
          </div>
          
          <div className="impact-card">
            <div className="card-icon">👁️</div>
            <h3>Visão</h3>
            <p>Um Brasil onde todos os jovens tenham oportunidades de desenvolver seu potencial máximo.</p>
          </div>
          
          <div className="impact-card">
            <div className="card-icon">💎</div>
            <h3>Valores</h3>
            <p>Excelência, compromisso, inovação e amor pelo Brasil.</p>
          </div>
          
          <div className="impact-card full">
            <div className="card-content">
              <h3>Legado que Transforma</h3>
              <p>
                Criado por Viviane Senna em 1994, o Instituto Ayrton Senna nasceu do sonho de Ayrton 
                de ajudar o próximo. Hoje, é a maior organização social do Brasil focada em educação, 
                mantendo vivo o legado de seu irmão através da transformação de milhões de vidas.
              </p>
            </div>
            <div className="card-visual">
              <div className="legacy-number">S12</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="cta-container">
          <div className="cta-content">
            <h2>Faça Parte da História</h2>
            <p>
              Sua contribuição ajuda a manter vivo o sonho de Ayrton de um Brasil melhor 
              através da educação. Cada doação transforma vidas.
            </p>
            <div className="cta-buttons">
              <button className="cta-btn primary">Doar Agora</button>
              <button className="cta-btn secondary">Seja Voluntário</button>
            </div>
          </div>
          <div className="cta-visual">
            <div className="heart-pulse">
              <span>❤️</span>
              <div className="pulse-rings"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer Info */}
      <section className="foundation-footer">
        <div className="footer-content">
          <div className="footer-brand">
            <span className="brand-initials">IAS</span>
            <span className="brand-full">Instituto Ayrton Senna</span>
          </div>
          <div className="footer-links">
            <a href="#about">Sobre</a>
            <a href="#programs">Programas</a>
            <a href="#donate">Doar</a>
            <a href="#contact">Contato</a>
          </div>
          <div className="footer-social">
            <span>🌐 institutoayrtonsenna.org.br</span>
          </div>
        </div>
        <div className="footer-tagline">
          "O legado de um campeão vive na educação do Brasil"
        </div>
      </section>
    </div>
  );
};

export default Foundation;