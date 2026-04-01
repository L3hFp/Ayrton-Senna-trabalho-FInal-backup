// pages/Championships.jsx
import React, { useState } from 'react';
import { 
  Crown, 
  Flag, 
  Timer, 
  Trophy,
  Star,
  Target
} from 'lucide-react';
import '../styles/Championships.css';

const Championships = () => {
  const [activeYear, setActiveYear] = useState(1988);

  const championships = {
    1988: {
      team: 'McLaren-Honda',
      car: 'MP4/4',
      engine: 'RA168E 1.5L V6 Turbo',
      wins: 8,
      poles: 13,
      points: 90,
      races: 16,
      winRate: 50.0,
      podiums: 11,
      fastestLaps: 3,
      rival: 'Alain Prost',
      margin: 3,
      highlight: 'Estreia vitoriosa com McLaren. Dominância absoluta com recorde de 13 poles em 16 corridas.',
      quote: 'If you no longer go for a gap that exists, you are no longer a racing driver.',
      color: '#ff6600',
      gradient: 'linear-gradient(135deg, #ff6600 0%, #ff8800 100%)'
    },
    1990: {
      team: 'McLaren-Honda',
      car: 'MP4/5B',
      engine: 'RA109E 3.5L V10',
      wins: 6,
      poles: 10,
      points: 78,
      races: 16,
      winRate: 37.5,
      podiums: 11,
      fastestLaps: 2,
      rival: 'Alain Prost',
      margin: 7,
      highlight: 'Duelo épico contra Prost. Título conquistado no Japão com manobra controversa na primeira curva.',
      quote: 'Money is a strange business. People who haven\'t got it aim it strongly.',
      color: '#ff6600',
      gradient: 'linear-gradient(135deg, #ff6600 0%, #ff4400 100%)'
    },
    1991: {
      team: 'McLaren-Honda',
      car: 'MP4/6',
      engine: 'RA121E 3.5L V12',
      wins: 7,
      poles: 8,
      points: 96,
      races: 16,
      winRate: 43.8,
      podiums: 12,
      fastestLaps: 2,
      rival: 'Nigel Mansell',
      margin: 24,
      highlight: 'Tricampeonato conquistado em casa, no Brasil. Largou na pole e venceu com carro travado na 6ª marcha.',
      quote: 'And suddenly I realized that I was no longer driving the car consciously.',
      color: '#ff6600',
      gradient: 'linear-gradient(135deg, #ff6600 0%, #cc3300 100%)'
    }
  };

  const years = [1988, 1990, 1991];
  const current = championships[activeYear];

  return (
    <div className="championships-page">
      {/* Header Section */}
      <section className="champ-hero">
        <div className="hero-crowns">
          <Crown size={48} color="#ffd700" fill="#ffd700" />
          <Crown size={64} color="#ffd700" fill="#ffd700" />
          <Crown size={48} color="#ffd700" fill="#ffd700" />
        </div>
        <h1 className="hero-title">
          <span className="title-top">WORLD</span>
          <span className="title-bottom">CHAMPION</span>
        </h1>
        <p className="hero-subtitle">
          <span className="subtitle-icons">
            <Crown size={16} /> <Crown size={16} /> <Crown size={16} />
          </span>
          Três Coroas • Uma Lenda Eterna
        </p>
        <div className="hero-stats">
          <div className="h-stat">
            <span>1988</span>
            <div className="h-bar"></div>
          </div>
          <div className="h-stat">
            <span>1990</span>
            <div className="h-bar"></div>
          </div>
          <div className="h-stat">
            <span>1991</span>
            <div className="h-bar"></div>
          </div>
        </div>
      </section>

      {/* Year Selector */}
      <section className="selector-section">
        <div className="year-tabs">
          {years.map(year => (
            <button
              key={year}
              className={`year-tab ${activeYear === year ? 'active' : ''}`}
              onClick={() => setActiveYear(year)}
            >
              <span className="tab-number">{year}</span>
              <div className="tab-glow"></div>
              {activeYear === year && <div className="tab-indicator"></div>}
            </button>
          ))}
        </div>
      </section>

      {/* Main Display */}
      <section className="display-section" style={{ '--champ-color': current.color }}>
        <div className="display-container">
          {/* Left: Visual */}
          <div className="display-visual">
            <div className="trophy-container">
              <div className="trophy-glow"></div>
              
              {/* TROFÉU F1 ULTRA-REALISTA */}
              <svg viewBox="0 0 240 400" className="trophy-svg">
                <defs>
                  {/* Prata cromado realista */}
                  <linearGradient id="chromeSilver" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#4a4a4a" />
                    <stop offset="10%" stopColor="#8a8a8a" />
                    <stop offset="25%" stopColor="#ffffff" />
                    <stop offset="40%" stopColor="#c0c0c0" />
                    <stop offset="55%" stopColor="#e8e8e8" />
                    <stop offset="70%" stopColor="#a0a0a0" />
                    <stop offset="85%" stopColor="#d0d0d0" />
                    <stop offset="100%" stopColor="#5a5a5a" />
                  </linearGradient>
                  
                  {/* Prata escuro para sombras */}
                  <linearGradient id="darkSilver" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#707070" />
                    <stop offset="50%" stopColor="#404040" />
                    <stop offset="100%" stopColor="#202020" />
                  </linearGradient>
                  
                  {/* Ouro 18k realista */}
                  <linearGradient id="realGold" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#bf953f" />
                    <stop offset="25%" stopColor="#fcf6ba" />
                    <stop offset="50%" stopColor="#b38728" />
                    <stop offset="75%" stopColor="#fbf5b7" />
                    <stop offset="100%" stopColor="#aa771c" />
                  </linearGradient>
                  
                  {/* Ouro escuro para relevo */}
                  <linearGradient id="darkGold" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#8a6d1f" />
                    <stop offset="100%" stopColor="#5a4a0f" />
                  </linearGradient>
                  
                  {/* Base preta emborrachada */}
                  <linearGradient id="matteBlack" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#2a2a2a" />
                    <stop offset="50%" stopColor="#1a1a1a" />
                    <stop offset="100%" stopColor="#0a0a0a" />
                  </linearGradient>
                  
                  {/* Safira FIA */}
                  <radialGradient id="fiaSapphire" cx="30%" cy="30%" r="70%">
                    <stop offset="0%" stopColor="#6bb6ff" />
                    <stop offset="50%" stopColor="#1e5aa8" />
                    <stop offset="100%" stopColor="#0a2a5a" />
                  </radialGradient>
                  
                  {/* Reflexo de ambiente */}
                  <linearGradient id="envReflection" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="rgba(255,255,255,0)" />
                    <stop offset="50%" stopColor="rgba(255,255,255,0.3)" />
                    <stop offset="100%" stopColor="rgba(255,255,255,0)" />
                  </linearGradient>
                  
                  {/* Sombra complexa */}
                  <filter id="realShadow" x="-50%" y="-20%" width="200%" height="150%">
                    <feGaussianBlur in="SourceAlpha" stdDeviation="8"/>
                    <feOffset dx="0" dy="10" result="offsetblur"/>
                    <feComponentTransfer>
                      <feFuncA type="linear" slope="0.5"/>
                    </feComponentTransfer>
                    <feMerge> 
                      <feMergeNode/>
                      <feMergeNode in="SourceGraphic"/> 
                    </feMerge>
                  </filter>
                  
                  {/* Brilho metálico */}
                  <filter id="metalGlow">
                    <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
                    <feMerge>
                      <feMergeNode in="coloredBlur"/>
                      <feMergeNode in="SourceGraphic"/>
                    </feMerge>
                  </filter>
                </defs>
                
                {/* BASE PRETA QUADRADA COM BISEL */}
                <path d="M50 360 L50 390 Q50 395, 55 395 L185 395 Q190 395, 190 390 L190 360 Q190 355, 185 355 L55 355 Q50 355, 50 360 Z" 
                      fill="url(#matteBlack)" filter="url(#realShadow)"/>
                
                {/* BISEL DA BASE */}
                <rect x="55" y="358" width="130" height="34" rx="2" fill="none" stroke="#444" strokeWidth="1"/>
                <rect x="60" y="363" width="120" height="24" rx="1" fill="none" stroke="#333" strokeWidth="0.5"/>
                
                {/* LOGO FIA GRAVADO */}
                <text x="120" y="382" textAnchor="middle" fill="#666" fontSize="9" fontWeight="bold" 
                      fontFamily="Arial, sans-serif" letterSpacing="1">FIA</text>
                
                {/* PEÇA DE LIGAÇÃO METÁLICA */}
                <path d="M95 355 L95 340 L145 340 L145 355 Z" fill="url(#darkSilver)"/>
                <ellipse cx="120" cy="340" rx="28" ry="8" fill="#505050"/>
                <ellipse cx="120" cy="338" rx="24" ry="6" fill="url(#chromeSilver)"/>
                
                {/* BASE CROMADA REDONDA */}
                <ellipse cx="120" cy="335" rx="60" ry="15" fill="url(#chromeSilver)" filter="url(#realShadow)"/>
                <ellipse cx="120" cy="332" rx="55" ry="12" fill="#e0e0e0"/>
                
                {/* COLUNA CENTRAL COM DETALHES */}
                <path d="M100 335 Q100 300, 105 270 L135 270 Q140 300, 140 335 Z" 
                      fill="url(#chromeSilver)"/>
                
                {/* ANÉIS DECORATIVOS NA BASE */}
                <ellipse cx="120" cy="320" rx="35" ry="6" fill="none" stroke="url(#realGold)" strokeWidth="2"/>
                <ellipse cx="120" cy="312" rx="32" ry="5" fill="none" stroke="url(#darkGold)" strokeWidth="1"/>
                
                {/* CORPO PRINCIPAL - FORMATO CÔNICO INVERTIDO */}
                <path d="M75 40 
                         Q70 40, 65 45 
                         Q60 55, 62 70 
                         Q65 90, 75 115 
                         Q85 140, 95 170 
                         Q105 200, 108 230 
                         Q110 260, 108 270 
                         L132 270 
                         Q130 260, 132 230 
                         Q135 200, 145 170 
                         Q155 140, 165 115 
                         Q175 90, 178 70 
                         Q180 55, 175 45 
                         Q170 40, 165 40 
                         Q140 35, 120 35 
                         Q100 35, 75 40 Z" 
                      fill="url(#chromeSilver)" filter="url(#realShadow)"/>
                
                {/* FACETAS DO CORPO (efeito cristal) */}
                <path d="M85 50 Q90 100, 100 150 Q105 200, 108 260" 
                      fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="1"/>
                <path d="M155 50 Q150 100, 140 150 Q135 200, 132 260" 
                      fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="1"/>
                <path d="M100 45 Q110 100, 115 160 Q118 220, 117 265" 
                      fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="1"/>
                <path d="M140 45 Q130 100, 125 160 Q122 220, 123 265" 
                      fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="1"/>
                
                {/* REFLEXO PRINCIPAL (esquerda) */}
                <path d="M75 50 Q72 80, 78 120 Q85 160, 95 200" 
                      fill="none" stroke="rgba(255,255,255,0.6)" strokeWidth="8" strokeLinecap="round" filter="url(#metalGlow)"/>
                
                {/* REFLEXO SECUNDÁRIO (direita) */}
                <path d="M165 60 Q168 90, 162 130" 
                      fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="4" strokeLinecap="round"/>
                
                {/* ANÉIS DOURADOS TORCIDOS (12 anéis) */}
                <g opacity="0.95">
                  <ellipse cx="120" cy="60" rx="52" ry="7" fill="none" stroke="url(#realGold)" strokeWidth="3"/>
                  <ellipse cx="120" cy="78" rx="50" ry="6.5" fill="none" stroke="url(#realGold)" strokeWidth="3"/>
                  <ellipse cx="120" cy="96" rx="48" ry="6" fill="none" stroke="url(#realGold)" strokeWidth="3"/>
                  <ellipse cx="120" cy="114" rx="46" ry="6" fill="none" stroke="url(#realGold)" strokeWidth="3"/>
                  <ellipse cx="120" cy="132" rx="44" ry="5.5" fill="none" stroke="url(#realGold)" strokeWidth="3"/>
                  <ellipse cx="120" cy="150" rx="42" ry="5.5" fill="none" stroke="url(#realGold)" strokeWidth="3"/>
                  <ellipse cx="120" cy="168" rx="40" ry="5" fill="none" stroke="url(#realGold)" strokeWidth="3"/>
                  <ellipse cx="120" cy="186" rx="38" ry="5" fill="none" stroke="url(#realGold)" strokeWidth="3"/>
                  <ellipse cx="120" cy="204" rx="36" ry="4.5" fill="none" stroke="url(#realGold)" strokeWidth="3"/>
                  <ellipse cx="120" cy="222" rx="34" ry="4.5" fill="none" stroke="url(#realGold)" strokeWidth="3"/>
                  <ellipse cx="120" cy="240" rx="32" ry="4" fill="none" stroke="url(#realGold)" strokeWidth="3"/>
                  <ellipse cx="120" cy="258" rx="30" ry="4" fill="none" stroke="url(#realGold)" strokeWidth="3"/>
                </g>
                
                {/* SOMBRA DOS ANÉIS */}
                <g opacity="0.3">
                  <ellipse cx="122" cy="62" rx="52" ry="7" fill="none" stroke="#000" strokeWidth="2"/>
                  <ellipse cx="122" cy="80" rx="50" ry="6.5" fill="none" stroke="#000" strokeWidth="2"/>
                  <ellipse cx="122" cy="98" rx="48" ry="6" fill="none" stroke="#000" strokeWidth="2"/>
                </g>
                
                {/* JOIA AZUL FIA CENTRAL */}
                <circle cx="120" cy="90" r="8" fill="url(#fiaSapphire)" stroke="url(#realGold)" strokeWidth="2"/>
                <circle cx="118" cy="88" r="3" fill="rgba(255,255,255,0.6)"/>
                
                {/* BORDA SUPERIOR COM RELEVO */}
                <path d="M65 45 Q120 30, 175 45" fill="none" stroke="url(#realGold)" strokeWidth="4" strokeLinecap="round"/>
                <ellipse cx="120" cy="42" rx="55" ry="10" fill="#d0d0d0" stroke="#a0a0a0" strokeWidth="1"/>
                <ellipse cx="120" cy="40" rx="50" ry="8" fill="url(#chromeSilver)"/>
                
                {/* INTERIOR DOURADO */}
                <ellipse cx="120" cy="45" rx="45" ry="12" fill="url(#realGold)" opacity="0.4"/>
                <ellipse cx="120" cy="48" rx="40" ry="10" fill="#8a6d1f" opacity="0.3"/>
                
                {/* DETALHE DE PARAFUSOS NO TOPO */}
                <circle cx="75" cy="42" r="3" fill="url(#darkGold)"/>
                <circle cx="165" cy="42" r="3" fill="url(#darkGold)"/>
                <circle cx="120" cy="35" r="3" fill="url(#darkGold)"/>
                
                {/* REFLEXO DO AMBIENTE (JANELA) */}
                <path d="M90 80 Q95 120, 100 160" fill="none" stroke="rgba(200,230,255,0.2)" strokeWidth="15" strokeLinecap="round"/>
                
                {/* GRAVAÇÃO DOS NOMES (simulada) */}
                <text x="120" y="140" textAnchor="middle" fill="rgba(0,0,0,0.2)" fontSize="4" 
                      fontFamily="Arial" transform="rotate(-5 120 140)">AYRTON SENNA</text>
              </svg>
              
              <div className="confetti-effect">
                {[...Array(15)].map((_, i) => (
                  <div 
                    key={i} 
                    className="confetti-piece"
                    style={{
                      left: `${Math.random() * 100}%`,
                      animationDelay: `${Math.random() * 3}s`,
                      backgroundColor: ['#ffd700', '#009c3b', '#ff6600'][Math.floor(Math.random() * 3)]
                    }}
                  />
                ))}
              </div>
            </div>
            
            <div className="car-info">
              <div className="car-badge" style={{ background: current.gradient }}>
                <Target size={16} /> {current.car}
              </div>
              <span className="car-engine">{current.engine}</span>
            </div>
          </div>

          {/* Right: Stats */}
          <div className="display-stats">
            <div className="stat-header">
              <h2>{activeYear} Season</h2>
              <span className="team-badge">{current.team}</span>
            </div>

            <div className="stats-grid">
              <div className="stat-box wins">
                <div className="stat-icon">
                  <Flag size={32} color="#009c3b" />
                </div>
                <div className="stat-data">
                  <span className="stat-num">{current.wins}</span>
                  <span className="stat-label">Wins</span>
                </div>
                <div className="stat-bar">
                  <div className="bar-fill" style={{ width: `${(current.wins / 16) * 100}%` }}></div>
                </div>
              </div>

              <div className="stat-box poles">
                <div className="stat-icon">
                  <Timer size={32} color="#ff6600" />
                </div>
                <div className="stat-data">
                  <span className="stat-num">{current.poles}</span>
                  <span className="stat-label">Poles</span>
                </div>
                <div className="stat-bar">
                  <div className="bar-fill" style={{ width: `${(current.poles / 16) * 100}%` }}></div>
                </div>
              </div>

              <div className="stat-box points">
                <div className="stat-icon">
                  <Trophy size={32} color="#ffd700" />
                </div>
                <div className="stat-data">
                  <span className="stat-num">{current.points}</span>
                  <span className="stat-label">Points</span>
                </div>
                <div className="stat-bar">
                  <div className="bar-fill" style={{ width: '100%' }}></div>
                </div>
              </div>

              <div className="stat-box rate">
                <div className="win-rate-circle">
                  <svg viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="45" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="8"/>
                    <circle 
                      cx="50" 
                      cy="50" 
                      r="45" 
                      fill="none" 
                      stroke="url(#rateGrad)" 
                      strokeWidth="8"
                      strokeDasharray={`${current.winRate * 2.83} 283`}
                      strokeLinecap="round"
                      transform="rotate(-90 50 50)"
                    />
                    <defs>
                      <linearGradient id="rateGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#009c3b" />
                        <stop offset="100%" stopColor="#ffd700" />
                      </linearGradient>
                    </defs>
                  </svg>
                  <div className="rate-text">
                    <span className="rate-value">{current.winRate}%</span>
                    <span className="rate-label">Win Rate</span>
                  </div>
                </div>
              </div>

              <div className="stat-box podiums">
                <span className="mini-num">{current.podiums}</span>
                <span className="mini-label">Podiums</span>
              </div>

              <div className="stat-box fastest">
                <span className="mini-num">{current.fastestLaps}</span>
                <span className="mini-label">Fastest Laps</span>
              </div>

              <div className="stat-box rival">
                <span className="rival-label">Main Rival</span>
                <span className="rival-name">{current.rival}</span>
                <span className="rival-margin">Margin: {current.margin} pts</span>
              </div>

              <div className="stat-box races">
                <span className="mini-num">{current.races}</span>
                <span className="mini-label">Races</span>
              </div>
            </div>

            <div className="highlight-box">
              <h4>
                <Trophy size={20} /> Season Highlight
              </h4>
              <p>{current.highlight}</p>
            </div>

            <blockquote className="season-quote">
              "{current.quote}"
            </blockquote>
          </div>
        </div>
      </section>

      {/* Podium Section */}
      <section className="podium-section">
        <h3 className="podium-title">
          <Star size={28} /> Hall of Fame
        </h3>
        <div className="podium-display">
          <div className={`podium-item ${activeYear === 1990 ? 'active' : ''}`} onClick={() => setActiveYear(1990)}>
            <div className="podium-base" style={{ height: '120px' }}>
              <span className="podium-year">1990</span>
              <span className="podium-place">2nd</span>
            </div>
          </div>
          
          <div className={`podium-item first ${activeYear === 1988 ? 'active' : ''}`} onClick={() => setActiveYear(1988)}>
            <div className="podium-base" style={{ height: '180px' }}>
              <div className="podium-crown">
                <Crown size={32} color="#ffd700" fill="#ffd700" />
              </div>
              <span className="podium-year">1988</span>
              <span className="podium-place">1st</span>
            </div>
          </div>
          
          <div className={`podium-item ${activeYear === 1991 ? 'active' : ''}`} onClick={() => setActiveYear(1991)}>
            <div className="podium-base" style={{ height: '100px' }}>
              <span className="podium-year">1991</span>
              <span className="podium-place">3rd</span>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom Quote */}
      <section className="champ-footer">
        <div className="footer-line"></div>
        <p className="footer-quote">"Being second is to be the first of the ones who lose."</p>
        <span className="footer-signature">— Ayrton Senna</span>
      </section>
    </div>
  );
};

export default Championships;