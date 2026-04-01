// pages/Home.jsx
import React, { useState, useEffect, useRef } from 'react';
import { 
  Trophy, 
  Crown, 
  Car, 
  Sparkles, 
  Flag, 
  Award, 
  Heart, 
  Newspaper, 
  Calendar, 
  Video, 
  ChevronLeft, 
  ChevronRight, 
  Play,
  Star,
  TrendingUp,
  Circle,
  Target,
  Zap,
  Medal,
  Clock,
  User,
  BookOpen,
  ChevronRightCircle
} from 'lucide-react';
import '../styles/Home.css';

const Home = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [currentMoment, setCurrentMoment] = useState(0);
  const heroRef = useRef(null);
  const rafRef = useRef(null);
  const targetRef = useRef({ x: 0, y: 0 });

  // Slides do Banner Principal
  const bannerSlides = [
    {
      type: 'image',
      src: 'https://www.sportphotogallery.com/content/images/cmsfiles/product/19305/19305-zoom.jpg',
      title: 'AYRTON SENNA',
      subtitle: 'O Maior de Todos os Tempos',
      year: '1960 — 1994'
    },
    {
      type: 'video',
      thumbnail: 'https://cdn-3.motorsport.com/images/amp/6xEDEKm0/s6/formula-1-monaco-gp-1988-ayrto-2.jpg',
      title: 'MONACO 1988',
      subtitle: 'A Volta Mágica na Chuva',
      year: 'Pole Position Histórica'
    },
    {
      type: 'image',
      src: 'https://www.autohebdo.fr/app/uploads/2024/03/DPPI_00000361_113-e1711274410740.jpg',
      title: 'TRICAMPEÃO',
      subtitle: '3 Títulos Mundiais',
      year: '1988 • 1990 • 1991'
    }
  ];

  // Momentos do Carrossel
  const moments = [
    {
      year: '1984',
      title: 'Estreia na F1',
      team: 'Toleman',
      description: 'Estreia impressionante no GP do Brasil. Primeiros pontos em Jacarepaguá.',
      image: Car,
      color: '#666'
    },
    {
      year: '1985',
      title: 'Primeira Vitória',
      team: 'Lotus',
      description: 'Vitória épica em Portugal sob chuva forte. Primeiro de 41 triunfos.',
      image: Trophy,
      color: '#ffd700'
    },
    {
      year: '1988',
      title: 'Primeiro Título',
      team: 'McLaren',
      description: 'Dominância absoluta com 8 vitórias e recorde de 13 poles na temporada.',
      image: Crown,
      color: '#e85e00'
    },
    {
      year: '1990',
      title: 'Bicampeonato',
      team: 'McLaren',
      description: 'Duelo lendário contra Prost. Título conquistado no Japão.',
      image: Crown,
      color: '#e85e00'
    },
    {
      year: '1991',
      title: 'Tricampeonato',
      team: 'McLaren',
      description: 'Vitória emocionante em Interlagos, carro sem 6ª marcha. Herói nacional.',
      image: Award,
      color: '#009c3b'
    },
    {
      year: '1994',
      title: 'Legado Eterno',
      team: 'Williams',
      description: 'Imola, 1º de maio. O legado que transformou a segurança na F1 para sempre.',
      image: Sparkles,
      color: '#ffd700'
    }
  ];

  // Efeito Parallax no Hero - Sensibilidade Reduzida
  useEffect(() => {
    const handleMouseMove = (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 8;
      const y = (e.clientY / window.innerHeight - 0.5) * 8;
      
      targetRef.current = { x, y };
    };

    const animate = () => {
      if (heroRef.current) {
        const currentX = parseFloat(heroRef.current.style.getPropertyValue('--rotate-y') || 0);
        const currentY = parseFloat(heroRef.current.style.getPropertyValue('--rotate-x') || 0);
        
        const newX = currentX + (targetRef.current.x - currentX) * 0.08;
        const newY = currentY + (targetRef.current.y - currentY) * 0.08;
        
        heroRef.current.style.setProperty('--rotate-y', newX);
        heroRef.current.style.setProperty('--rotate-x', newY);
        heroRef.current.style.transform = `perspective(1000px) rotateY(${newX}deg) rotateX(${-newY}deg)`;
      }
      rafRef.current = requestAnimationFrame(animate);
    };

    window.addEventListener('mousemove', handleMouseMove);
    rafRef.current = requestAnimationFrame(animate);
    
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  // Auto-play dos slides
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % bannerSlides.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [bannerSlides.length]);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % bannerSlides.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + bannerSlides.length) % bannerSlides.length);

  return (
    <div className="senna-home">
      {/* Banner Principal */}
      <section className="hero-banner" ref={heroRef}>
        <div className="banner-slides">
          {bannerSlides.map((slide, index) => (
            <div 
              key={index} 
              className={`banner-slide ${currentSlide === index ? 'active' : ''}`}
            >
              <div 
                className="slide-bg"
                style={{ backgroundImage: `url(${slide.src || slide.thumbnail})` }}
              />
              <div className="slide-overlay"></div>
              <div className="slide-content">
                <span className="slide-year">{slide.year}</span>
                <h1 className="slide-title">{slide.title}</h1>
                <p className="slide-subtitle">{slide.subtitle}</p>
                {slide.type === 'video' && (
                  <button className="play-btn">
                    <Play size={20} /> Assistir Vídeo
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Controles do Banner */}
        <div className="banner-controls">
          <button className="control-btn prev" onClick={prevSlide}>
            <ChevronLeft size={24} />
          </button>
          <div className="slide-indicators">
            {bannerSlides.map((_, index) => (
              <button 
                key={index}
                className={`indicator ${currentSlide === index ? 'active' : ''}`}
                onClick={() => setCurrentSlide(index)}
              >
                  {/*circulo*/}
              </button>
            ))}
          </div>
          <button className="control-btn next" onClick={nextSlide}>
            <ChevronRight size={24} />
          </button>
        </div>

        {/* Efeito de Chuva (Senna na chuva) */}
        <div className="rain-effect"></div>
      </section>

      {/* Seção de Estatísticas Rápidas */}
      <section className="quick-stats">
        <div className="stats-container">
          <div className="stat-box">
            <Target size={32} className="stat-icon" />
            <span className="stat-num">161</span>
            <span className="stat-label">GPs Disputados</span>
          </div>
          <div className="stat-box highlight">
            <Trophy size={32} className="stat-icon" />
            <span className="stat-num">41</span>
            <span className="stat-label">Vitórias</span>
          </div>
          <div className="stat-box highlight">
            <Zap size={32} className="stat-icon" />
            <span className="stat-num">65</span>
            <span className="stat-label">Pole Positions</span>
          </div>
          <div className="stat-box">
            <Medal size={32} className="stat-icon" />
            <span className="stat-num">3</span>
            <span className="stat-label">Títulos Mundiais</span>
          </div>
          <div className="stat-box">
            <Star size={32} className="stat-icon" />
            <span className="stat-num">610</span>
            <span className="stat-label">Pontos na Carreira</span>
          </div>
        </div>
      </section>

      {/* Biografia */}
      <section className="biography-section">
        <div className="bio-container">
          <div className="bio-image">
            <div className="image-frame">
              <div className="placeholder-image">
                <img 
                  src="https://cdn.artphotolimited.com/images/5bec49f59592db3119aba76c/1000x1000/ayrton-senna-monaco-1986-gros-plan.jpg" 
                  alt="Ayrton Senna"
                  className="senna-portrait"
                />
              </div>
              <div className="frame-decoration"></div>
            </div>
          </div>
          
          <div className="bio-content">
            <div className="section-tag">
              <BookOpen size={16} /> Biografia
            </div>
            <h2 className="bio-title">Ayrton Senna <span>da Silva</span></h2>
            <div className="bio-dates">
              <Clock size={16} /> 21 de março de 1960 — 1º de maio de 1994
            </div>
            
            <div className="bio-text">
              <p>
                Nascido em São Paulo, Ayrton Senna começou no kart aos 4 anos de idade. 
                Sua trajetória no automobilismo foi marcada por uma busca incessante pela 
                perfeição, combinando talento natural com uma ética de trabalho incomparável.
              </p>
              <p>
                Estreou na Fórmula 1 em 1984 pela Toleman, mas foi na Lotus (1985-1987) que 
                conquistou suas primeiras vitórias. Sua era de ouro veio na McLaren (1988-1993), 
                onde se tornou tricampeão mundial e estabeleceu recordes que permanecem até hoje.
              </p>
              <p>
                Além das pistas, Senna era profundamente humanitário. Meses antes de sua morte, 
                criou o Instituto Ayrton Senna, que hoje transforma milhões de vidas através da educação.
              </p>
            </div>

            <div className="bio-highlights">
              <div className="highlight-item">
                <Trophy className="h-icon" size={24} color="#ffd700" />
                <span className="h-text">3x Campeão Mundial</span>
              </div>
              <div className="highlight-item">
                <Flag className="h-icon" size={24} color="#009c3b" />
                <span className="h-text">Ídolo Nacional</span>
              </div>
              <div className="highlight-item">
                <Heart className="h-icon" size={24} color="#e85e00" />
                <span className="h-text">Legado Humanitário</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* História em Timeline */}
      <section className="history-section">
        <div className="history-header">
          <span className="section-tag">
            <TrendingUp size={16} /> Trajetória
          </span>
          <h2>A Jornada de uma Lenda</h2>
        </div>

        <div className="timeline-carousel">
          <button 
            className="timeline-nav prev"
            onClick={() => setCurrentMoment((prev) => (prev - 1 + moments.length) % moments.length)}
          >
            <ChevronLeft size={32} />
          </button>

          <div className="timeline-viewport">
            <div 
              className="timeline-track"
              style={{ transform: `translateX(-${currentMoment * 100}%)` }}
            >
              {moments.map((moment, index) => {
                const IconComponent = moment.image;
                return (
                  <div key={index} className="timeline-card" style={{ '--card-color': moment.color }}>
                    <div className="card-year">{moment.year}</div>
                    <div className="card-icon">
                      <IconComponent size={64} color={moment.color} strokeWidth={1.5} />
                    </div>
                    <h3 className="card-title">{moment.title}</h3>
                    <span className="card-team">{moment.team}</span>
                    <p className="card-desc">{moment.description}</p>
                    <div className="card-line"></div>
                  </div>
                );
              })}
            </div>
          </div>

          <button 
            className="timeline-nav next"
            onClick={() => setCurrentMoment((prev) => (prev + 1) % moments.length)}
          >
            <ChevronRight size={32} />
          </button>
        </div>

        <div className="timeline-dots">
          {moments.map((_, index) => (
            <button
              key={index}
              className={`dot ${currentMoment === index ? 'active' : ''}`}
              onClick={() => setCurrentMoment(index)}
            >
              <Circle size={12} fill={currentMoment === index ? "currentColor" : "none"} />
            </button>
          ))}
        </div>
      </section>

      {/* Galeria de Fotos */}
      <section className="gallery-section">
        <div className="gallery-header">
          <span className="section-tag">
            <Star size={16} /> Galeria
          </span>
          <h2>Momentos Inesquecíveis</h2>
        </div>
        
        <div className="photo-grid">
          <div className="photo-item large">
            <div className="photo-placeholder">
              <img 
                src="https://www.ayrton-senna.net/wp-content/uploads/2014/08/Senna-Monaco1988.jpg" 
                alt="Primeira Vitória - Portugal 1985"
              />
              <div className="photo-overlay">
                <Trophy size={32} />
                <span>Primeira Vitória - Portugal 1985</span>
              </div>
            </div>
          </div>
          <div className="photo-item">
            <div className="photo-placeholder">
              <img 
                src="https://robbreport.com/wp-content/uploads/2025/11/1991-mclaren-mp4-6-1.jpg?w=1024" 
                alt="1988 McLaren"
              />
              <div className="photo-overlay">
                <Crown size={24} />
                <span>1988</span>
              </div>
            </div>
          </div>
          <div className="photo-item">
            <div className="photo-placeholder">
              <img 
                src="https://www.autohebdo.fr/app/uploads/2024/03/DPPI_00000361_113-e1711274410740.jpg" 
                alt="Interlagos 1991"
              />
              <div className="photo-overlay">
                <Flag size={24} />
                <span>Interlagos 1991</span>
              </div>
            </div>
          </div>
          <div className="photo-item">
            <div className="photo-placeholder">
              <img 
                src="https://cdn-3.motorsport.com/images/amp/6xEDEKm0/s6/formula-1-monaco-gp-1988-ayrto-2.jpg" 
                alt="McLaren Era"
              />
              <div className="photo-overlay">
                <Car size={24} />
                <span>McLaren Era</span>
              </div>
            </div>
          </div>
          <div className="photo-item wide">
            <div className="photo-placeholder">
              <img 
                src="https://www.ayrton-senna.net/wp-content/uploads/2015/06/Ayrton-Senna-Williams-1994.jpg" 
                alt="Legado Eterno"
              />
              <div className="photo-overlay">
                <Star size={32} />
                <span>Legado Eterno</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Seção de Notícias / CTA */}
      <section className="news-section">
        <div className="news-container">
          <div className="news-content">
            <div className="news-badge">
              <Zap size={14} fill="currentColor" /> NOVO
            </div>
            <h2>Fique por Dentro</h2>
            <p>
              Acompanhe as últimas notícias sobre o legado de Ayrton Senna, 
              eventos do Instituto, homenagens e histórias exclusivas da Fórmula 1.
            </p>
            <a href="/noticias" className="news-btn">
              <span>Ver Notícias</span>
              <ChevronRight size={24} />
            </a>
          </div>
          <div className="news-visual">
            <div className="news-cards">
              <div className="mini-card">
                <Newspaper size={20} />
                <span>Últimas Atualizações</span>
              </div>
              <div className="mini-card">
                <Calendar size={20} />
                <span>Eventos</span>
              </div>
              <div className="mini-card">
                <Video size={20} />
                <span>Vídeos Exclusivos</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="final-cta">
        <div className="cta-content">
          <h2>"O segredo da vida é não ter medo"</h2>
          <p>
            <User size={16} /> Ayrton Senna
          </p>
          <div className="cta-buttons">
            <a href="foundation" className="btn-primary">
              <Heart size={18} /> Conheça o Instituto
            </a>
            <a href="career" className="btn-secondary">
              <TrendingUp size={18} /> Explorar Carreira
            </a>
          </div>
        </div>
        <div className="cta-decoration">S12</div>
      </section>
    </div>
  );
};

export default Home;