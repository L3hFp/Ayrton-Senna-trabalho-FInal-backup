// pages/Estatisticas.jsx
import React, { useState, useEffect, useRef } from 'react';
import '../styles/Estatisticas.css';

const Estatisticas = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [animatedNumbers, setAnimatedNumbers] = useState({});
  const [hoveredCard, setHoveredCard] = useState(null);
  const sectionRef = useRef(null);

  // Dados completos das estatísticas
  const statsData = {
    overview: [
      { id: 1, label: 'Títulos Mundiais', value: 3, suffix: '', icon: '👑', color: '#ffd700', description: '1988, 1990, 1991' },
      { id: 2, label: 'Vitórias', value: 41, suffix: '', icon: '🏆', color: '#009c3b', description: 'Em 161 Grandes Prêmios' },
      { id: 3, label: 'Pole Positions', value: 65, suffix: '', icon: '⏱️', color: '#e85e00', description: 'Recorde histórico' },
      { id: 4, label: 'Pódios', value: 80, suffix: '', icon: '🥇', color: '#009c3b', description: '49.7% de presença' },
      { id: 5, label: 'Voltas Rápidas', value: 19, suffix: '', icon: '⚡', color: '#ffd700', description: 'Melhor volta na corrida' },
      { id: 6, label: 'GPs Disputados', value: 161, suffix: '', icon: '🏎️', color: '#666', description: '10 temporadas na F1' }
    ],
    records: [
      { id: 1, label: 'Vitórias em Mônaco', value: 6, unit: 'x', description: 'Maior vencedor do Principado', image: 'monaco' },
      { id: 2, label: 'Poles em Mônaco', value: 5, unit: 'x', description: 'Dominador absoluto de Monte Carlo', image: 'monaco-pole' },
      { id: 3, label: 'Poles em 1988', value: 13, unit: 'em 16', description: 'Recorde de poles em uma temporada', image: '1988' },
      { id: 4, label: 'Vitórias Consecutivas', value: 5, unit: 'GPs', description: '1991-1992 com McLaren', image: 'wins' },
      { id: 5, label: 'Diferença Pole-Largada', value: 1.5, unit: 's+', description: 'Frente ao 2º colocado em 1988', image: 'gap' },
      { id: 6, label: 'Rain Master', value: 7, unit: 'vitórias', description: 'Na chuva - lendário', image: 'rain' }
    ],
    seasons: [
      { year: 1984, team: 'Toleman', races: 15, wins: 0, poles: 0, points: 13, position: 9, color: '#ffffff', highlight: 'Estreia impressionante' },
      { year: 1985, team: 'Lotus', races: 16, wins: 2, poles: 7, points: 38, position: 4, color: '#ffd700', highlight: 'Primeiras vitórias' },
      { year: 1986, team: 'Lotus', races: 16, wins: 2, poles: 8, points: 55, position: 4, color: '#ffd700', highlight: 'Duelos épicos' },
      { year: 1987, team: 'Lotus', races: 16, wins: 2, poles: 1, points: 57, position: 3, color: '#ffd700', highlight: 'Preparação para o topo' },
      { year: 1988, team: 'McLaren', races: 16, wins: 8, poles: 13, points: 90, position: 1, color: '#e85e00', highlight: 'PRIMEIRO TÍTULO' },
      { year: 1989, team: 'McLaren', races: 16, wins: 6, poles: 2, points: 60, position: 2, color: '#e85e00', highlight: 'Batalha com Prost' },
      { year: 1990, team: 'McLaren', races: 16, wins: 6, poles: 10, points: 78, position: 1, color: '#e85e00', highlight: 'BICAMPEÃO' },
      { year: 1991, team: 'McLaren', races: 16, wins: 7, poles: 8, points: 96, position: 1, color: '#e85e00', highlight: 'TRICAMPEÃO' },
      { year: 1992, team: 'McLaren', races: 16, wins: 3, poles: 1, points: 50, position: 4, color: '#e85e00', highlight: 'Williams dominante' },
      { year: 1993, team: 'McLaren', races: 16, wins: 5, poles: 1, points: 73, position: 2, color: '#e85e00', highlight: 'Donington Park mágico' },
      { year: 1994, team: 'Williams', races: 3, wins: 0, poles: 0, points: 0, position: '-', color: '#0058c0', highlight: 'Tragédia em Imola' }
    ],
    teams: [
      { name: 'Toleman', years: '1984', races: 15, wins: 0, podiums: 3, color: '#ffffff', best: '2º em Mônaco 1984' },
      { name: 'Team Lotus', years: '1985-1987', races: 48, wins: 6, podiums: 17, color: '#ffd700', best: '6 vitórias memoráveis' },
      { name: 'McLaren', years: '1988-1993', races: 96, wins: 35, podiums: 53, color: '#e85e00', best: '3 Campeonatos Mundiais' },
      { name: 'Williams', years: '1994', races: 2, wins: 0, podiums: 0, color: '#0058c0', best: 'Infelizmente inacabado' }
    ],
    videos: [
      { id: 1, title: 'Mônaco 1984 - Estreia na Chuva', duration: '3:45', views: '12M', thumbnail: 'monaco-1984' },
      { id: 2, title: 'Primeira Vitória - Portugal 1985', duration: '5:20', views: '8.5M', thumbnail: 'portugal-1985' },
      { id: 3, title: 'Donington Park 1993 - A Volta Mágica', duration: '4:15', views: '25M', thumbnail: 'donington-1993' },
      { id: 4, title: 'Interlagos 1991 - O Maior GP do Brasil', duration: '6:30', views: '18M', thumbnail: 'interlagos-1991' }
    ]
  };

  // Animação dos números
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const cards = entry.target.querySelectorAll('.stat-card');
            cards.forEach((card, index) => {
              setTimeout(() => {
                const value = parseInt(card.dataset.value);
                animateValue(card.dataset.id, value);
              }, index * 100);
            });
          }
        });
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, [activeTab]);

  const animateValue = (id, end) => {
    let start = 0;
    const duration = 2000;
    const increment = end / (duration / 16);
    
    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setAnimatedNumbers(prev => ({ ...prev, [id]: end }));
        clearInterval(timer);
      } else {
        setAnimatedNumbers(prev => ({ ...prev, [id]: Math.floor(start) }));
      }
    }, 16);
  };

  const renderOverview = () => (
    <div className="stats-overview" ref={sectionRef}>
      <div className="stats-grid">
        {statsData.overview.map((stat) => (
          <div 
            key={stat.id} 
            className="stat-card" 
            data-id={stat.id}
            data-value={stat.value}
            onMouseEnter={() => setHoveredCard(stat.id)}
            onMouseLeave={() => setHoveredCard(null)}
            style={{ '--card-color': stat.color }}
          >
            <div className="card-glow"></div>
            <div className="card-icon">{stat.icon}</div>
            <div className="card-value">
              {animatedNumbers[stat.id] || 0}
              {stat.suffix}
            </div>
            <div className="card-label">{stat.label}</div>
            <div className="card-desc">{stat.description}</div>
            {hoveredCard === stat.id && (
              <div className="card-shine"></div>
            )}
          </div>
        ))}
      </div>
      
      <div className="comparison-banner">
        <div className="banner-content">
          <h3>65 Pole Positions</h3>
          <p>Recorde que durou 12 anos até ser quebrado por Schumacher</p>
          <div className="comparison-bar">
            <div className="bar-senna" style={{ width: '65%' }}>Senna 65</div>
            <div className="bar-prost" style={{ width: '33%' }}>Prost 33</div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderRecords = () => (
    <div className="records-section">
      <div className="records-header">
        <h3>Recordes que Definem uma Lenda</h3>
        <p>Números que poucos, se algum, conseguiram igualar</p>
      </div>
      
      <div className="records-grid">
        {statsData.records.map((record, index) => (
          <div key={record.id} className="record-card" style={{ animationDelay: `${index * 0.1}s` }}>
            <div className="record-visual">
              <div className="visual-placeholder" style={{ background: `linear-gradient(135deg, ${record.id % 2 === 0 ? '#009c3b20' : '#ffd70020'}, transparent)` }}>
                <span>{record.label.split(' ')[0]}</span>
              </div>
            </div>
            <div className="record-content">
              <div className="record-number">
                {record.value}
                <small>{record.unit}</small>
              </div>
              <div className="record-title">{record.label}</div>
              <div className="record-desc">{record.description}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="monaco-highlight">
        <div className="monaco-content">
          <h4>👑 Rei de Mônaco</h4>
          <p>6 vitórias em Monte Carlo - recorde absoluto</p>
          <div className="monaco-years">
            <span>1987</span>
            <span>1989</span>
            <span>1990</span>
            <span>1991</span>
            <span>1992</span>
            <span>1993</span>
          </div>
        </div>
        <div className="monaco-visual">
          <div className="track-outline"></div>
        </div>
      </div>
    </div>
  );

  const renderSeasons = () => (
    <div className="seasons-section">
      <div className="seasons-timeline">
        {statsData.seasons.map((season, index) => (
          <div 
            key={season.year} 
            className={`season-card ${season.position === 1 ? 'champion' : ''}`}
            style={{ '--team-color': season.color }}
          >
            <div className="season-year">{season.year}</div>
            <div className="season-team">{season.team}</div>
            <div className="season-stats">
              <div className="s-stat">
                <span>{season.races}</span>
                <small>GPs</small>
              </div>
              <div className="s-stat highlight">
                <span>{season.wins}</span>
                <small>Vitórias</small>
              </div>
              <div className="s-stat highlight">
                <span>{season.poles}</span>
                <small>Poles</small>
              </div>
              <div className="s-stat">
                <span>{season.points}</span>
                <small>Pts</small>
              </div>
            </div>
            {season.position === 1 && (
              <div className="champion-badge">🏆 CAMPEÃO</div>
            )}
            <div className="season-highlight">{season.highlight}</div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderTeams = () => (
    <div className="teams-section">
      <div className="teams-comparison">
        {statsData.teams.map((team, index) => (
          <div 
            key={team.name} 
            className="team-bar"
            style={{ 
              '--team-color': team.color,
              '--win-height': `${(team.wins / 35) * 100}%`
            }}
          >
            <div className="bar-visual">
              <div className="win-column"></div>
              <div className="podium-column"></div>
            </div>
            <div className="bar-info">
              <h4>{team.name}</h4>
              <span>{team.years}</span>
              <div className="bar-stats">
                <span>{team.wins} vitórias</span>
                <span>{team.podiums} pódios</span>
              </div>
              <div className="bar-best">{team.best}</div>
            </div>
          </div>
        ))}
      </div>
      
      <div className="mclaren-dominance">
        <h4>Era McLaren: 1988-1993</h4>
        <p>96 GPs • 35 Vitórias • 53 Pódios • 3 Títulos</p>
        <div className="dominance-visual">
          <div className="donut-chart">
            <svg viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="40" fill="none" stroke="#333" strokeWidth="20"/>
              <circle cx="50" cy="50" r="40" fill="none" stroke="#e85e00" strokeWidth="20" 
                strokeDasharray="125 251" strokeLinecap="round" transform="rotate(-90 50 50)"/>
              <text x="50" y="55" textAnchor="middle" fill="#fff" fontSize="14" fontWeight="bold">36%</text>
            </svg>
            <span>Win Rate</span>
          </div>
        </div>
      </div>
    </div>
  );

  const renderVideos = () => (
    <div className="videos-section">
      <div className="videos-header">
        <h3>Momentos Inesquecíveis</h3>
        <p>Vídeos que capturam a essência de um campeão</p>
      </div>
      
      <div className="videos-grid">
        {statsData.videos.map((video) => (
          <div key={video.id} className="video-card">
            <div className="video-thumbnail">
              <div className="thumbnail-placeholder" style={{ background: `linear-gradient(135deg, #${['009c3b', 'ffd700', 'e85e00', '0058c0'][video.id - 1]}20, transparent)` }}>
                <span className="play-icon">▶</span>
                <span className="video-title-overlay">{video.title}</span>
              </div>
              <div className="video-duration">{video.duration}</div>
            </div>
            <div className="video-info">
              <h4>{video.title}</h4>
              <div className="video-meta">
                <span>{video.views} visualizações</span>
                <span>•</span>
                <span>HD</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="rain-master-video">
        <div className="rm-content">
          <h4>🌧️ The Rain Master</h4>
          <p>Donington Park 1993 - A maior exibição de pilotagem na chuva da história da F1</p>
          <button className="watch-btn">Assistir Documentário Completo</button>
        </div>
        <div className="rm-stats">
          <div>
            <span>7º</span>
            <small>Largada</small>
          </div>
          <div>
            <span>1º</span>
            <small>1ª Volta</small>
          </div>
          <div>
            <span>1:53</span>
            <small>Vantagem</small>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="estatisticas-page">
      {/* Header */}
      <header className="stats-header">
        <div className="header-stripes">
          <div className="stripe green"></div>
          <div className="stripe yellow"></div>
          <div className="stripe blue"></div>
        </div>
        <div className="header-content">
          <h1>ESTATÍSTICAS</h1>
          <h2>AYRTON SENNA</h2>
          <div className="header-subtitle">Números de uma Lenda</div>
        </div>
      </header>

      {/* Navigation Tabs */}
      <nav className="stats-nav">
        <button 
          className={`nav-btn ${activeTab === 'overview' ? 'active' : ''}`}
          onClick={() => setActiveTab('overview')}
        >
          <span>📊</span> Visão Geral
        </button>
        <button 
          className={`nav-btn ${activeTab === 'records' ? 'active' : ''}`}
          onClick={() => setActiveTab('records')}
        >
          <span>🏆</span> Recordes
        </button>
        <button 
          className={`nav-btn ${activeTab === 'seasons' ? 'active' : ''}`}
          onClick={() => setActiveTab('seasons')}
        >
          <span>📅</span> Temporadas
        </button>
        <button 
          className={`nav-btn ${activeTab === 'teams' ? 'active' : ''}`}
          onClick={() => setActiveTab('teams')}
        >
          <span>🏎️</span> Equipes
        </button>
        <button 
          className={`nav-btn ${activeTab === 'videos' ? 'active' : ''}`}
          onClick={() => setActiveTab('videos')}
        >
          <span>🎬</span> Vídeos
        </button>
      </nav>

      {/* Main Content */}
      <main className="stats-main">
        {activeTab === 'overview' && renderOverview()}
        {activeTab === 'records' && renderRecords()}
        {activeTab === 'seasons' && renderSeasons()}
        {activeTab === 'teams' && renderTeams()}
        {activeTab === 'videos' && renderVideos()}
      </main>

      {/* Footer Quote */}
      <footer className="stats-footer">
        <div className="footer-content">
          <blockquote>
            "E ele já é o maior de todos os tempos, não há dúvida."
            <cite>— Juan Manuel Fangio, 5x Campeão Mundial</cite>
          </blockquote>
          <div className="footer-number">S12</div>
        </div>
      </footer>
    </div>
  );
};

export default Estatisticas;