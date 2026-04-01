import { useEffect, useRef, useState } from 'react';
import "../styles/Timeline.css";

const EVENTOS = [
  {
    ano: '1960',
    titulo: 'Nascimento',
    descricao: 'Ayrton Senna da Silva nasce em São Paulo, no dia 21 de março de 1960. Desde cedo demonstra interesse por esportes a motor.',
    categoria: 'vida',
    imagem: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/33/Ayrton_Senna_1988.jpg/400px-Ayrton_Senna_1988.jpg',
  },
  {
    ano: '1973',
    titulo: 'Primeiro Kart',
    descricao: 'Aos 13 anos, Senna compete em sua primeira corrida de kart, dando início à trajetória que o levaria ao topo do automobilismo mundial.',
    categoria: 'kart',
  },
  {
    ano: '1981',
    titulo: 'Fórmula Ford',
    descricao: 'Muda-se para a Inglaterra para competir na Fórmula Ford 1600, vencendo o campeonato em seu primeiro ano.',
    categoria: 'formula',
  },
  {
    ano: '1983',
    titulo: 'Fórmula 3',
    descricao: 'Domina o campeonato britânico de Fórmula 3 com 12 vitórias em 20 corridas, chamando a atenção das equipes de F1.',
    categoria: 'formula',
  },
  {
    ano: '1984',
    titulo: 'Estreia na Fórmula 1',
    descricao: 'Estreia pela Toleman. No GP de Mônaco, em condições de chuva, mostra seu talento ao quase vencer a prova.',
    categoria: 'f1',
    destaque: true,
  },
  {
    ano: '1985',
    titulo: 'Lotus',
    descricao: 'Transfere-se para a Lotus, onde conquista suas primeiras vitórias na F1 e se consolida como piloto de elite.',
    categoria: 'f1',
  },
  {
    ano: '1988',
    titulo: 'Primeiro Título Mundial',
    descricao: 'Na McLaren, ao lado de Alain Prost, conquista seu primeiro campeonato mundial com 8 vitórias na temporada.',
    categoria: 'titulo',
    destaque: true,
  },
  {
    ano: '1990',
    titulo: 'Segundo Título Mundial',
    descricao: 'Bicampeão mundial após uma das temporadas mais intensas de sua carreira, marcada pela rivalidade com Prost.',
    categoria: 'titulo',
    destaque: true,
  },
  {
    ano: '1991',
    titulo: 'Terceiro Título Mundial',
    descricao: 'Tricampeão mundial. A vitória em casa, no Brasil, é uma das mais emocionantes de sua carreira.',
    categoria: 'titulo',
    destaque: true,
  },
  {
    ano: '1993',
    titulo: 'A Lenda de Donington',
    descricao: 'No GP da Europa, realiza a "Volta dos Deuses" em Donington, considerada uma das maiores performances da história da F1.',
    categoria: 'f1',
    destaque: true,
  },
  {
    ano: '1994',
    titulo: 'Tragédia em Ímola',
    descricao: 'Falece no dia 1º de maio de 1994, após acidente no GP de San Marino. Deixa um legado eterno no esporte e na humanidade.',
    categoria: 'legado',
    destaque: true,
  },
  {
    ano: '1994',
    titulo: 'Legado Eterno',
    descricao: 'O Instituto Ayrton Senna é criado para continuar seu trabalho social, beneficiando milhões de crianças e jovens brasileiros.',
    categoria: 'legado',
  },
];

const CATEGORIAS = {
  vida: { cor: '#10b981', label: 'Vida' },
  kart: { cor: '#f59e0b', label: 'Kart' },
  formula: { cor: '#3b82f6', label: 'Fórmula' },
  f1: { cor: '#8b5cf6', label: 'F1' },
  titulo: { cor: '#ef4444', label: 'Título' },
  legado: { cor: '#ec4899', label: 'Legado' },
};

function Timeline() {
  const [itensVisiveis, setItensVisiveis] = useState(new Set());
  const itemRefs = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = entry.target.dataset.index;
            setItensVisiveis((prev) => new Set([...prev, index]));
          }
        });
      },
      {
        threshold: 0.2,
        rootMargin: '0px 0px -50px 0px',
      }
    );

    itemRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <main className="timeline-page">
      <header className="timeline-header">
        <h1>Linha do Tempo</h1>
        <p>A jornada de Ayrton Senna através dos anos</p>
      </header>

      <div className="timeline-container">
        <div className="timeline-linha"></div>
        
        {EVENTOS.map((evento, index) => {
          const isPar = index % 2 === 0;
          const isVisivel = itensVisiveis.has(String(index));
          
          return (
            <article
              key={evento.ano + evento.titulo}
              ref={(el) => (itemRefs.current[index] = el)}
              data-index={index}
              className={`timeline-item ${isPar ? 'esquerda' : 'direita'} ${
                isVisivel ? 'visivel' : ''
              } ${evento.destaque ? 'destaque' : ''}`}
            >
              <div className="timeline-ponto">
                <span 
                  className="ponto-categoria"
                  style={{ backgroundColor: CATEGORIAS[evento.categoria].cor }}
                ></span>
              </div>
              
              <div className="timeline-card">
                <div className="card-header">
                  <span 
                    className="ano-badge"
                    style={{ 
                      backgroundColor: CATEGORIAS[evento.categoria].cor,
                      boxShadow: `0 4px 15px ${CATEGORIAS[evento.categoria].cor}40`
                    }}
                  >
                    {evento.ano}
                  </span>
                  <span 
                    className="categoria-tag"
                    style={{ color: CATEGORIAS[evento.categoria].cor }}
                  >
                    {CATEGORIAS[evento.categoria].label}
                  </span>
                </div>
                
                <h3 className="card-titulo">{evento.titulo}</h3>
                <p className="card-descricao">{evento.descricao}</p>
                
                {evento.imagem && (
                  <div className="card-imagem">
                    <img src={evento.imagem} alt={evento.titulo} loading="lazy" />
                  </div>
                )}
              </div>
            </article>
          );
        })}
      </div>

      <footer className="timeline-footer">
        <blockquote>
          "Se você quer ser bem sucedido, precisa ter dedicação total, 
          buscar seu último limite e dar o melhor de si mesmo."
          <cite>— Ayrton Senna</cite>
        </blockquote>
      </footer>
    </main>
  );
}

export default Timeline;