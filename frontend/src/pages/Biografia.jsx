import React, { useState, useEffect } from 'react';
import '../styles/biografia.css';

const timelineData = [
  {
    year: '1960',
    title: 'O Início em São Paulo',
    description: 'Ayrton Senna da Silva nasceu em 21 de março de 1960, em São Paulo, Brasil. Desde cedo, demonstrou paixão por velocidade e competição.',
    image: 'https://kimi-web-img.moonshot.cn/img/media.whichcar.com.au/a3d98d38139cadb3bdb95fb4a020361d90f3444c.jpg',
    side: 'left'
  },
  {
    year: '1973',
    title: 'Primeiros Passos no Kart',
    description: 'Aos 13 anos, Senna começou a competir oficialmente no kart. Sua determinação era visível desde os primeiros anos na categoria.',
    image: 'https://kimi-web-img.moonshot.cn/img/www.ayrton-senna.net/9478fee76aa12f5985ebd14a4608fd910c8258ad.jpg',
    side: 'right'
  },
  {
    year: '1981',
    title: 'Campeão Mundial de Kart',
    description: 'Conquistou o Campeonato Mundial de Kart em 1981, demonstrando talento excepcional que o levaria à Fórmula 1.',
    image: 'https://kimi-web-img.moonshot.cn/img/hips.hearstapps.com/99a3f4737e30d36fd5151c2b868495001fd12bef.jpg',
    side: 'left'
  },
  {
    year: '1984',
    title: 'Estreia na Fórmula 1',
    description: 'Estreou na Fórmula 1 pela Toleman. No GP de Mônaco, em condições de chuva, mostrou ao mundo seu talento extraordinário.',
    image: 'https://kimi-web-img.moonshot.cn/img/cdn-3.motorsport.com/ee55967a581acdae28c70981c2091c2e74c7a44c.jpg',
    side: 'right'
  },
  {
    year: '1985-1987',
    title: 'Era Lotus',
    description: 'Na Lotus, Senna conquistou suas primeiras vitórias na F1. O carro preto e dourado se tornou icônico em suas mãos.',
    image: 'https://kimi-web-img.moonshot.cn/img/automobilist.com/6dbf9cd21e2f0f95cf00d3a3ab54d100a06a974e.jpg',
    side: 'left'
  },
  {
    year: '1988',
    title: 'Primeiro Campeonato Mundial',
    description: 'Na McLaren, ao lado de Alain Prost, conquistou seu primeiro título mundial. A temporada de 1988 é considerada uma das melhores da história.',
    image: 'https://kimi-web-img.moonshot.cn/img/static.wikia.nocookie.net/d4869bff6455df9a974755295c6d1269e277fb50',
    side: 'right'
  },
  {
    year: '1990',
    title: 'Bicampeão Mundial',
    description: 'Conquistou seu segundo título mundial após uma das rivalidades mais intensas da história da F1 contra Alain Prost.',
    image: 'https://kimi-web-img.moonshot.cn/img/cdn-3.motorsport.com/ee55967a581acdae28c70981c2091c2e74c7a44c.jpg',
    side: 'left'
  },
  {
    year: '1991',
    title: 'Tricampeão em Casa',
    description: 'Conquistou seu terceiro título mundial no GP do Brasil, em Interlagos. A vitória em casa, com problemas no câmbio, é lendária.',
    image: 'https://kimi-web-img.moonshot.cn/img/www.ayrton-senna.net/ac072fe72cc73451ce8911b77f43500aaf410830.jpg',
    side: 'right'
  },
  {
    year: '1994',
    title: 'Legado Eterno',
    description: 'Em 1º de maio de 1994, durante o GP de San Marino, Ayrton Senna faleceu após um acidente em Ímola. Seu legado, porém, vive para sempre.',
    image: 'https://kimi-web-img.moonshot.cn/img/static.wixstatic.com/92fe2538062852b0a777b56d9b3175f7a4916da5.png',
    side: 'left'
  }
];

const quotes = [
  {
    text: "Se você não está disposto a arriscar o incomum, terá que se contentar com o comum.",
    context: "Sobre ambição"
  },
  {
    text: "O dinheiro é um resultado, não um objetivo.",
    context: "Sobre prioridades"
  },
  {
    text: "Racing, competing, is in my blood. It's part of me, it's part of my life.",
    context: "Sobre paixão"
  },
  {
    text: "E ele já é o maior de todos os tempos, não há dúvida.",
    context: "Juan Manuel Fangio sobre Senna"
  }
];

const Biography = () => {
  const [activeQuote, setActiveQuote] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveQuote((prev) => (prev + 1) % quotes.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      const progress = (window.scrollY / totalScroll) * 100;
      setScrollProgress(progress);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="senna-bio">
      {/* Progress Bar */}
      <div className="scroll-progress" style={{ width: `${scrollProgress}%` }}></div>

      {/* Header */}
      <header className="bio-header">
        <div className="header-stripes">
          <div className="stripe green"></div>
          <div className="stripe yellow"></div>
          <div className="stripe blue"></div>
        </div>
        <div className="header-content">
          <h1>AYRTON SENNA</h1>
          <h2>A JORNADA DE UMA LENDA</h2>
          <div className="header-dates">1960 — 1994</div>
        </div>
      </header>

      {/* Intro Section */}
      <section className="bio-intro">
        <div className="intro-content">
          <div className="intro-text">
            <h3>O MAIOR DE TODOS OS TEMPOS</h3>
            <p>
              Ayrton Senna da Silva foi muito mais que um piloto de Fórmula 1.
              Ele foi um ícone que transcendeu o esporte a motor, tornando-se
              símbolo de determinação, fé e excelência. Sua busca incansável
              pela perfeição o levou a conquistar três campeonatos mundiais,
              41 vitórias e 65 pole positions.
            </p>
            <p>
              Mas seus números são apenas parte da história. Senna era conhecido
              por sua capacidade extraordinária de extrair o máximo de seus
              carros, especialmente na chuva, onde se tornou conhecido como
              "The Rain Master".
            </p>
            <div className="intro-stats">
              <div className="stat-item">
                <span className="stat-number">3x</span>
                <span className="stat-label">Campeão Mundial</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">41</span>
                <span className="stat-label">Vitórias</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">65</span>
                <span className="stat-label">Pole Positions</span>
              </div>
            </div>
          </div>
          <div className="intro-image">
            <img
              src="https://kimi-web-img.moonshot.cn/img/www.ayrton-senna.net/6b30bdfb98f11c49fd88ca17e9f8ce0ea6a2264c.jpg"
              alt="Senna Family"
            />
            <div className="image-caption">Senna com sua família</div>
          </div>
        </div>
      </section>

      {/* Quotes Section */}
      <section className="quotes-section">
        <div className="quotes-container">
          {quotes.map((quote, index) => (
            <div
              key={index}
              className={`quote-card ${index === activeQuote ? 'active' : ''}`}
            >
              <div className="quote-icon">"</div>
              <p className="quote-text">{quote.text}</p>
              <span className="quote-context">{quote.context}</span>
            </div>
          ))}
          <div className="quote-dots">
            {quotes.map((_, index) => (
              <button
                key={index}
                className={index === activeQuote ? 'active' : ''}
                onClick={() => setActiveQuote(index)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="timeline-section">
        <h3 className="section-title">LINHA DO TEMPO</h3>
        <div className="timeline-container">
          <div className="timeline-line"></div>
          {timelineData.map((item, index) => (
            <div key={index} className={`timeline-item ${item.side}`}>
              <div className="timeline-content">
                <div className="timeline-year">{item.year}</div>
                <h4 className="timeline-title">{item.title}</h4>
                <p className="timeline-desc">{item.description}</p>
              </div>
              <div className="timeline-image">
                <img src={item.image} alt={item.title} />
              </div>
              <div className="timeline-dot"></div>
            </div>
          ))}
        </div>
      </section>

      {/* Legacy Section */}
      <section className="legacy-section">
        <div className="legacy-content">
          <h3>LEGADO</h3>
          <div className="legacy-grid">
            <div className="legacy-card">
              <div className="legacy-icon">❤️</div>
              <h4>Instituto Ayrton Senna</h4>
              <p>Criado em 1994, o instituto já beneficiou milhões de crianças e jovens brasileiros através da educação.</p>
            </div>
            <div className="legacy-card">
              <div className="legacy-icon">🏎️</div>
              <h4>Influência na F1</h4>
              <p>Sua morte levou a mudanças drásticas na segurança da Fórmula 1, salvando incontáveis vidas.</p>
            </div>
            <div className="legacy-card">
              <div className="legacy-icon">🇧🇷</div>
              <h4>Herói Nacional</h4>
              <p>Para o Brasil, Senna representa a superação, a dedicação e o orgulho de ser brasileiro.</p>
            </div>
            <div className="legacy-card">
              <div className="legacy-icon">⭐</div>
              <h4>Inspiração Eterna</h4>
              <p>Sua filosofia de busca pela excelência continua inspirando atletas e pessoas ao redor do mundo.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer Quote */}
      <footer className="bio-footer">
        <div className="footer-content">
          <div className="final-quote">
            "E ele já é o maior de todos os tempos, não há dúvida."
            <span>— Juan Manuel Fangio</span>
          </div>
          <div className="footer-stripes">
            <div className="stripe green"></div>
            <div className="stripe yellow"></div>
            <div className="stripe blue"></div>
          </div>
          <div className="copyright">Sempre Seremos Senna</div>
        </div>
      </footer>
    </div>
  );
};

export default Biography;
