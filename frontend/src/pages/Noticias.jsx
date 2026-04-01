import { useEffect, useState, useMemo, useCallback } from 'react';
import "../styles/Noticias.css";

// Dados das notícias com fotos e vídeos reais do Senna
const NOTICIAS_SENNA = [
  {
    id: 1,
    titulo: "O Dia em que Senna Conquistou seu Primeiro Título",
    resumo: "Em 1988, Ayrton Senna conquistou seu primeiro campeonato mundial de Fórmula 1 pilotando pela McLaren, derrotando seu grande rival Alain Prost.",
    categoria: "historia",
    data: "30/10/1988",
    tempo: "5 min",
    tipo: "foto",
    imagem: "https://upload.wikimedia.org/wikipedia/commons/3/33/Ayrton_Senna_1988.jpg",
    videoUrl: null,
    curtidas: 1247,
    destaque: true,
    link: "https://pt.wikipedia.org/wiki/Ayrton_Senna"
  },
  {
    id: 2,
    titulo: "A Lendária Volta de Donington 1993",
    resumo: "Considerada uma das maiores voltas da história da F1, Senna ultrapassou quatro carros na primeira volta, na chuva, mostrando sua genialidade.",
    categoria: "corridas",
    data: "11/04/1993",
    tempo: "4 min",
    tipo: "video",
    imagem: "https://upload.wikimedia.org/wikipedia/commons/4/44/Ayrton_Senna_1993.jpg",
    videoUrl: "https://www.youtube.com/embed/3O_KqtVgGqQ",
    curtidas: 3892,
    destaque: true,
    link: "https://www.youtube.com/watch?v=3O_KqtVgGqQ"
  },
  {
    id: 3,
    titulo: "O Legado do Instituto Ayrton Senna",
    resumo: "Fundado pela família em 1994, o instituto já beneficiou mais de 3 milhões de crianças e jovens brasileiros através da educação.",
    categoria: "instituto",
    data: "15/05/2024",
    tempo: "6 min",
    tipo: "foto",
    imagem: "https://upload.wikimedia.org/wikipedia/commons/6/6e/Ayrton_Senna_helmet.jpg",
    videoUrl: null,
    curtidas: 856,
    destaque: false,
    link: "https://www.institutoayrtonsenna.org.br"
  },
  {
    id: 4,
    titulo: "Senna vs Prost: A Maior Rivalidade da F1",
    resumo: "A história de uma das rivalidades mais intensas do automobilismo mundial, que dividiu o mundo entre dois gênios.",
    categoria: "historia",
    data: "22/03/2024",
    tempo: "8 min",
    tipo: "video",
    imagem: "https://upload.wikimedia.org/wikipedia/commons/5/5c/Ayrton_Senna_McLaren.jpg",
    videoUrl: "https://www.youtube.com/embed/F1uZMwQ8Ylc",
    curtidas: 2156,
    destaque: true,
    link: "https://www.youtube.com/watch?v=F1uZMwQ8Ylc"
  },
  {
    id: 5,
    titulo: "Os Números do Tricampeão",
    resumo: "Analisando as estatísticas impressionantes de Senna: 41 vitórias, 65 pole positions e 3 campeonatos mundiais em apenas 10 anos de F1.",
    categoria: "estatisticas",
    data: "01/05/2024",
    tempo: "3 min",
    tipo: "foto",
    imagem: "https://upload.wikimedia.org/wikipedia/commons/9/9e/Senna_wins_1991_US_GP.jpg",
    videoUrl: null,
    curtidas: 743,
    destaque: false,
    link: null
  },
  {
    id: 6,
    titulo: "Documentário: O Brasileiro que Conquistou o Mundo",
    resumo: "Novo documentário exclusivo conta a história de como Senna se tornou o maior ídolo brasileiro do esporte mundial.",
    categoria: "midia",
    data: "10/04/2024",
    tempo: "10 min",
    tipo: "video",
    imagem: "https://upload.wikimedia.org/wikipedia/commons/7/7e/Ayrton_Senna_1991.jpg",
    videoUrl: "https://www.youtube.com/embed/8QjWw5qE7lw",
    curtidas: 1567,
    destaque: false,
    link: "https://www.youtube.com/watch?v=8QjWw5qE7lw"
  },
  {
    id: 7,
    titulo: "GP do Brasil 1991: A Vitória em Casa",
    resumo: "Senna conquistou sua primeira vitória no Brasil em Interlagos, com a bandeira verde e amarela nas mãos e o país inteiro em festa.",
    categoria: "corridas",
    data: "24/03/1991",
    tempo: "5 min",
    tipo: "video",
    imagem: "https://upload.wikimedia.org/wikipedia/commons/2/2e/Senna_Brazil_1991.jpg",
    videoUrl: "https://www.youtube.com/embed/0yDGBOY27mE",
    curtidas: 4521,
    destaque: true,
    link: "https://www.youtube.com/watch?v=0yDGBOY27mE"
  },
  {
    id: 8,
    titulo: "A Família Senna: Memórias e Legado",
    resumo: "Viviane Senna, irmã do piloto, fala sobre a missão de manter vivo o legado de Ayrton através do trabalho social.",
    categoria: "instituto",
    data: "18/02/2024",
    tempo: "7 min",
    tipo: "foto",
    imagem: "https://upload.wikimedia.org/wikipedia/commons/a/a5/Ayrton_Senna_family.jpg",
    videoUrl: null,
    curtidas: 923,
    destaque: false,
    link: null
  }
];

const CATEGORIAS = [
  { id: 'todas', label: 'Todas', cor: '#ffd700' },
  { id: 'historia', label: 'História', cor: '#009c3b' },
  { id: 'corridas', label: 'Corridas', cor: '#e85e00' },
  { id: 'instituto', label: 'Instituto', cor: '#2563eb' },
  { id: 'estatisticas', label: 'Estatísticas', cor: '#dc2626' },
  { id: 'midia', label: 'Mídia', cor: '#7c3aed' },
];

function Noticias() {
  const [noticias, setNoticias] = useState([]);
  const [loading, setLoading] = useState(true);
  const [busca, setBusca] = useState('');
  const [categoriaAtiva, setCategoriaAtiva] = useState('todas');
  const [modalVideo, setModalVideo] = useState(null);

  // Carregar dados
  useEffect(() => {
    // Simula carregamento da API
    const timer = setTimeout(() => {
      setNoticias(NOTICIAS_SENNA);
      setLoading(false);
    }, 800);

    return () => clearTimeout(timer);
  }, []);

  // Filtrar notícias
  const noticiasFiltradas = useMemo(() => {
    const termo = busca.toLowerCase().trim();
    
    return noticias.filter((noticia) => {
      const matchBusca = noticia.titulo.toLowerCase().includes(termo) || 
                        noticia.resumo.toLowerCase().includes(termo);
      const matchCategoria = categoriaAtiva === 'todas' || noticia.categoria === categoriaAtiva;
      return matchBusca && matchCategoria;
    });
  }, [noticias, busca, categoriaAtiva]);

  // Separar destaques
  const noticiasDestaque = useMemo(() => 
    noticiasFiltradas.filter(n => n.destaque).slice(0, 3),
  [noticiasFiltradas]);

  const noticiasNormais = useMemo(() => 
    noticiasFiltradas.filter(n => !n.destaque),
  [noticiasFiltradas]);

  // Handler para curtir
  const handleCurtir = useCallback((id) => {
    setNoticias((prev) =>
      prev.map((n) =>
        n.id === id ? { ...n, curtidas: n.curtidas + 1 } : n
      )
    );
  }, []);

  // Abrir modal de vídeo
  const abrirVideo = useCallback((videoUrl) => {
    setModalVideo(videoUrl);
    document.body.style.overflow = 'hidden';
  }, []);

  // Fechar modal
  const fecharModal = useCallback(() => {
    setModalVideo(null);
    document.body.style.overflow = 'auto';
  }, []);

  // Loading
  if (loading) {
    return (
      <main className="noticias">
        <div className="senna-loading">
          <div className="senna-spinner">
            <div className="spinner-helmet"></div>
          </div>
          <p>Carregando história...</p>
          <div className="loading-stripes">
            <span className="stripe-green"></span>
            <span className="stripe-yellow"></span>
            <span className="stripe-blue"></span>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="noticias">
      {/* HEADER */}
      <header className="senna-header">
        <div className="header-content">
          <div className="header-icon">
            <svg viewBox="0 0 100 85" className="helmet-icon">
              <ellipse cx="50" cy="42" rx="48" ry="40" fill="#f8f8f8" stroke="#ffd700" strokeWidth="3"/>
              <path d="M15 35 Q50 15 85 35 Q80 55 50 62 Q20 55 15 35" fill="#1a1a2e"/>
              <path d="M10 25 Q50 8 90 25 L87 32 Q50 18 13 32 Z" fill="#ffd700"/>
              <path d="M8 30 Q50 12 92 30 L89 38 Q50 23 11 38 Z" fill="#009c3b"/>
              <text x="50" y="58" textAnchor="middle" fill="#009c3b" fontSize="22" fontWeight="bold">12</text>
            </svg>
          </div>
          <h1>NOTÍCIAS <span>SENNA</span></h1>
          <p className="header-subtitle">"O segundo é sempre o primeiro perdedor"</p>
          <div className="header-stripes">
            <span></span>
            <span></span>
            <span></span>
          </div>
        </div>
      </header>

      {/* BUSCA */}
      <div className="busca-senna">
        <div className="search-wrapper">
          <svg className="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="8"/>
            <path d="m21 21-4.35-4.35"/>
          </svg>
          <input
            type="search"
            className="search-input"
            placeholder="Buscar na história de Senna..."
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
          />
        </div>
      </div>

      {/* FILTROS */}
      <nav className="filtros-senna">
        {CATEGORIAS.map(({ id, label, cor }) => (
          <button
            key={id}
            onClick={() => setCategoriaAtiva(id)}
            className={`filtro-tag ${categoriaAtiva === id ? 'ativo' : ''}`}
            style={{
              '--categoria-cor': cor
            }}
          >
            <span className="tag-number">
              {id === 'todas' ? '00' : String(CATEGORIAS.indexOf(CATEGORIAS.find(c => c.id === id))).padStart(2, '0')}
            </span>
            {label}
          </button>
        ))}
      </nav>

      {/* DESTAQUES */}
      {noticiasDestaque.length > 0 && categoriaAtiva === 'todas' && !busca && (
        <section className="destaques-senna">
          <h2 className="section-title">
            <span className="title-number">01</span>
            DESTAQUES
          </h2>
          <div className="destaques-grid">
            {noticiasDestaque.map((noticia, index) => (
              <article 
                key={noticia.id} 
                className={`destaque-card destaque-${index + 1}`}
              >
                <div className="destaque-media">
                  {noticia.tipo === 'video' ? (
                    <>
                      <img src={noticia.imagem} alt={noticia.titulo} />
                      <button 
                        className="play-button"
                        onClick={() => abrirVideo(noticia.videoUrl)}
                      >
                        <svg viewBox="0 0 24 24" fill="currentColor">
                          <path d="M8 5v14l11-7z"/>
                        </svg>
                      </button>
                    </>
                  ) : (
                    <img src={noticia.imagem} alt={noticia.titulo} />
                  )}
                  <span 
                    className="categoria-badge"
                    style={{ background: CATEGORIAS.find(c => c.id === noticia.categoria)?.cor }}
                  >
                    {noticia.categoria}
                  </span>
                  {noticia.tipo === 'video' && (
                    <span className="video-badge">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <polygon points="5 3 19 12 5 21 5 3"/>
                      </svg>
                      VÍDEO
                    </span>
                  )}
                </div>
                <div className="destaque-content">
                  <h3>{noticia.titulo}</h3>
                  <p>{noticia.resumo}</p>
                  <div className="destaque-meta">
                    <time>{noticia.data}</time>
                    <span>•</span>
                    <span>{noticia.tempo} de leitura</span>
                  </div>
                  <div className="destaque-actions">
                    <button
                      className="btn-curtir-senna"
                      onClick={() => handleCurtir(noticia.id)}
                    >
                      <svg viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
                      </svg>
                      <span>{noticia.curtidas.toLocaleString()}</span>
                    </button>
                    {noticia.link && (
                      <a href={noticia.link} target="_blank" rel="noopener noreferrer" className="btn-link-senna">
                        Ver mais
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M5 12h14M12 5l7 7-7 7"/>
                        </svg>
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* LISTAGEM PRINCIPAL */}
      <section className="noticias-grid">
        <h2 className="section-title">
          <span className="title-number">
            {noticiasDestaque.length > 0 && categoriaAtiva === 'todas' && !busca ? '02' : '01'}
          </span>
          {busca ? `RESULTADOS (${noticiasFiltradas.length})` : 'TODAS AS NOTÍCIAS'}
        </h2>
        
        {noticiasFiltradas.length === 0 ? (
          <div className="sem-resultados-senna">
            <div className="empty-icon">🏁</div>
            <h3>Nenhuma notícia encontrada</h3>
            <p>Tente ajustar sua busca ou filtros</p>
            <button 
              onClick={() => {setBusca(''); setCategoriaAtiva('todas');}}
              className="btn-limpar"
            >
              Limpar filtros
            </button>
          </div>
        ) : (
          <div className="news-grid">
            {noticiasNormais.map((noticia) => (
              <article key={noticia.id} className="news-card-senna">
                <div className="card-media">
                  {noticia.tipo === 'video' ? (
                    <>
                      <img src={noticia.imagem} alt={noticia.titulo} />
                      <button 
                        className="play-button small"
                        onClick={() => abrirVideo(noticia.videoUrl)}
                      >
                        <svg viewBox="0 0 24 24" fill="currentColor">
                          <path d="M8 5v14l11-7z"/>
                        </svg>
                      </button>
                    </>
                  ) : (
                    <img src={noticia.imagem} alt={noticia.titulo} />
                  )}
                  <span 
                    className="categoria-tag"
                    style={{ background: CATEGORIAS.find(c => c.id === noticia.categoria)?.cor }}
                  >
                    {noticia.categoria}
                  </span>
                </div>
                <div className="card-content">
                  <h4>{noticia.titulo}</h4>
                  <p>{noticia.resumo}</p>
                  <div className="card-meta">
                    <time>{noticia.data}</time>
                    <span>{noticia.tempo}</span>
                  </div>
                  <div className="card-footer">
                    <button
                      className="btn-curtir-card"
                      onClick={() => handleCurtir(noticia.id)}
                    >
                      <svg viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
                      </svg>
                      <span>{noticia.curtidas.toLocaleString()}</span>
                    </button>
                    {noticia.link && (
                      <a href={noticia.link} target="_blank" rel="noopener noreferrer" className="card-link">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14L21 3"/>
                        </svg>
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* MODAL DE VÍDEO */}
      {modalVideo && (
        <div className="video-modal" onClick={fecharModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={fecharModal}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M18 6L6 18M6 6l12 12"/>
              </svg>
            </button>
            <div className="video-wrapper">
              <iframe
                src={modalVideo}
                title="Vídeo"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
          </div>
        </div>
      )}

      {/* FOOTER SENNA */}
      <footer className="noticias-footer">
        <div className="footer-content">
          <p className="footer-quote">"Racing is in my blood"</p>
          <div className="footer-years">1960 — 1994</div>
          <div className="footer-stripes">
            <span className="green"></span>
            <span className="yellow"></span>
            <span className="blue"></span>
          </div>
        </div>
      </footer>
    </main>
  );
}

export default Noticias;