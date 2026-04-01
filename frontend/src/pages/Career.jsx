// pages/Career.jsx
import React, { useState } from 'react';
import '../styles/Career.css';

const Career = () => {
  const [activeTeam, setActiveTeam] = useState(0);

  const teams = [
    {
      name: 'Toleman',
      years: '1984',
      color: '#0055ff',
      races: 14,
      wins: 0,
      poles: 0,
      description: 'Estreia na F1 com performance impressionante em Mônaco, quase vencendo na chuva.',
      highlight: '2º lugar em Mônaco 1984'
    },
    {
      name: 'Lotus',
      years: '1985-1987',
      color: '#ffcc00',
      races: 48,
      wins: 6,
      poles: 16,
      description: 'Primeiras vitórias e estabelecimento como mestre na chuva. Dominância nas classificações.',
      highlight: '6 vitórias, 16 poles'
    },
    {
      name: 'McLaren',
      years: '1988-1993',
      color: '#ff6600',
      races: 96,
      wins: 35,
      poles: 46,
      description: 'Era de ouro. Três campeonatos mundiais e algumas das performances mais icônicas da F1.',
      highlight: '3x Campeão Mundial'
    },
    {
      name: 'Williams',
      years: '1994',
      color: '#ffffff',
      races: 3,
      wins: 0,
      poles: 3,
      description: 'Trágica temporada final. Pole position em todas as corridas disputadas.',
      highlight: 'Pole em Imola'
    }
  ];

  // Ícones SVG customizados para cada marco
  const icons = {
    baby: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2a5 5 0 0 1 5 5v2a5 5 0 0 1-10 0V7a5 5 0 0 1 5-5z"/>
        <path d="M9 12h6"/>
        <path d="M12 12v6"/>
        <path d="M8 22h8"/>
        <circle cx="9" cy="7" r="1" fill="currentColor"/>
        <circle cx="15" cy="7" r="1" fill="currentColor"/>
      </svg>
    ),
    trophy: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/>
        <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/>
        <path d="M4 22h16"/>
        <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/>
        <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/>
        <path d="M18 2H6v7a6 6 0 0 0 12 0V2z"/>
      </svg>
    ),
    flag: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/>
        <line x1="4" y1="22" x2="4" y2="15"/>
      </svg>
    ),
    helmet: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2a7 7 0 0 1 7 7v3a2 2 0 0 1-2 2h-1v2a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2v-2H5a2 2 0 0 1-2-2V9a7 7 0 0 1 7-7h2z"/>
        <path d="M5 11h14"/>
        <path d="M12 2v9"/>
        <circle cx="9" cy="9" r="1" fill="currentColor"/>
      </svg>
    ),
    medal: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="9" r="5"/>
        <path d="M8.5 13.5L6 22l6-3 6 3-2.5-8.5"/>
        <path d="M12 6v3"/>
      </svg>
    ),
    crown: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2 4l3 12h14l3-12-6 7-4-7-4 7-6-7zm3 16h14"/>
        <path d="M12 2v2"/>
      </svg>
    ),
    star: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
      </svg>
    ),
    trafficLight: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="6" y="3" width="12" height="18" rx="2"/>
        <circle cx="12" cy="7" r="2" fill="currentColor"/>
        <circle cx="12" cy="12" r="2"/>
        <circle cx="12" cy="17" r="2"/>
      </svg>
    )
  };

  const milestones = [
    { year: '1960', event: 'Nascimento em São Paulo', icon: icons.baby },
    { year: '1973', event: 'Primeira vitória no kart', icon: icons.trophy },
    { year: '1981', event: 'Campeão Britânico de Fórmula Ford 1600', icon: icons.flag },
    { year: '1984', event: 'Estreia na F1 pela Toleman', icon: icons.trafficLight },
    { year: '1985', event: 'Primeira vitória em Portugal', icon: icons.medal },
    { year: '1988', event: 'Primeiro Campeonato Mundial', icon: icons.crown },
    { year: '1990', event: 'Bicampeonato Mundial', icon: icons.crown },
    { year: '1991', event: 'Tricampeonato Mundial', icon: icons.crown },
    { year: '1994', event: 'Legado eterno', icon: icons.star }
  ];

  return (
    <section id="career" className="senna-career">
      <div className="career-header">
        <div className="header-line"></div>
        <h2 className="career-title">RACING CAREER</h2>
        <p className="career-subtitle">1984 — 1994</p>
      </div>

      {/* Teams Showcase */}
      <div className="teams-showcase">
        <div className="teams-tabs">
          {teams.map((team, index) => (
            <button
              key={index}
              className={`team-tab ${activeTeam === index ? 'active' : ''}`}
              onClick={() => setActiveTeam(index)}
              style={{ '--team-color': team.color }}
            >
              <span className="tab-name">{team.name}</span>
              <span className="tab-years">{team.years}</span>
              <div className="tab-indicator"></div>
            </button>
          ))}
        </div>

        <div className="team-display">
          <div 
            className="team-card"
            style={{ '--team-color': teams[activeTeam].color }}
          >
            <div className="card-header">
              <h3 className="card-team">{teams[activeTeam].name}</h3>
              <span className="card-years">{teams[activeTeam].years}</span>
            </div>
            
            <div className="card-stats">
              <div className="c-stat">
                <span className="c-value">{teams[activeTeam].races}</span>
                <span className="c-label">Races</span>
              </div>
              <div className="c-stat">
                <span className="c-value">{teams[activeTeam].wins}</span>
                <span className="c-label">Wins</span>
              </div>
              <div className="c-stat">
                <span className="c-value">{teams[activeTeam].poles}</span>
                <span className="c-label">Poles</span>
              </div>
            </div>

            <p className="card-description">{teams[activeTeam].description}</p>
            
            <div className="card-highlight">
              <span className="highlight-label">Highlight</span>
              <span className="highlight-text">{teams[activeTeam].highlight}</span>
            </div>
          </div>

          {/* Car Silhouette */}
          <div className="car-silhouette" style={{ '--team-color': teams[activeTeam].color }}>
            <svg viewBox="0 0 400 150" className="f1-car">
              {/* Asa dianteira */}
              <path d="M10 80 L60 70 L80 85 L60 95 Z" fill="currentColor" opacity="0.9"/>
              {/* Nariz */}
              <path d="M80 85 L150 75 L200 70 L220 85 L200 100 L150 95 Z" fill="currentColor"/>
              {/* Cockpit */}
              <ellipse cx="180" cy="65" rx="25" ry="15" fill="#1a1a1a" stroke="currentColor" strokeWidth="2"/>
              {/* Asa traseira */}
              <path d="M320 40 L380 35 L390 50 L340 55 Z" fill="currentColor" opacity="0.9"/>
              {/* Motor */}
              <path d="M220 85 L320 75 L340 85 L320 95 L220 100 Z" fill="currentColor"/>
              {/* Rodas */}
              <circle cx="100" cy="110" r="20" fill="#1a1a1a" stroke="currentColor" strokeWidth="3"/>
              <circle cx="100" cy="110" r="12" fill="#333"/>
              <circle cx="280" cy="110" r="20" fill="#1a1a1a" stroke="currentColor" strokeWidth="3"/>
              <circle cx="280" cy="110" r="12" fill="#333"/>
              {/* Aerodinâmica */}
              <path d="M150 60 L250 50 L280 60 L250 70 Z" fill="currentColor" opacity="0.6"/>
            </svg>
          </div>
        </div>
      </div>

      {/* Timeline */}
      <div classNameName="career-timeline">
        <h3 className="timeline-title">Journey to Glory</h3>
        <div className="timeline-track">
          {milestones.map((item, index) => (
            <div key={index} className="timeline-node">
              <div className="node-icon">
                {item.icon}
              </div>
              <div className="node-content">
                <span className="node-year">{item.year}</span>
                <span className="node-event">{item.event}</span>
              </div>
              <div className="node-line"></div>
            </div>
          ))}
        </div>
      </div>

      {/* Quote Section */}
      <div className="career-quote">
        <blockquote>
          "I have no idols. I admire work, dedication and competence."
        </blockquote>
        <cite>— Ayrton Senna</cite>
      </div>
    </section>
  );
};

export default Career;