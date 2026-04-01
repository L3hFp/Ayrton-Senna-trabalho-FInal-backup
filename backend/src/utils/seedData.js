require('dotenv').config();
const mongoose = require('mongoose');
const Noticia = require('../models/Noticia');
const connectDB = require('../config/database');

const noticiasSeed = [
  {
    titulo: "O Dia em que Senna Conquistou seu Primeiro Título",
    resumo: "Em 1988, Ayrton Senna conquistou seu primeiro campeonato mundial de Fórmula 1 pilotando pela McLaren.",
    conteudo: "Conteúdo completo aqui...",
    categoria: "historia",
    tipo: "foto",
    imagem: "https://upload.wikimedia.org/wikipedia/commons/3/33/Ayrton_Senna_1988.jpg",
    data: new Date("1988-10-30"),
    tempoLeitura: "5 min",
    curtidas: 1247,
    destaque: true,
    tags: ["1988", "McLaren", "Campeonato", "Prost"]
  },
  {
    titulo: "A Lendária Volta de Donington 1993",
    resumo: "Considerada uma das maiores voltas da história da F1, Senna ultrapassou quatro carros na primeira volta.",
    conteudo: "Conteúdo completo aqui...",
    categoria: "corridas",
    tipo: "video",
    imagem: "https://upload.wikimedia.org/wikipedia/commons/4/44/Ayrton_Senna_1993.jpg",
    videoUrl: "https://www.youtube.com/embed/3O_KqtVgGqQ",
    data: new Date("1993-04-11"),
    tempoLeitura: "4 min",
    curtidas: 3892,
    destaque: true,
    tags: ["Donington", "1993", "Chuva", "Europa"]
  },
  {
    titulo: "O Legado do Instituto Ayrton Senna",
    resumo: "Fundado pela família em 1994, o instituto já beneficiou mais de 3 milhões de crianças.",
    conteudo: "Conteúdo completo aqui...",
    categoria: "instituto",
    tipo: "foto",
    imagem: "https://upload.wikimedia.org/wikipedia/commons/6/6e/Ayrton_Senna_helmet.jpg",
    data: new Date("2024-05-15"),
    tempoLeitura: "6 min",
    curtidas: 856,
    destaque: false,
    tags: ["Instituto", "Educação", "Legado"]
  },
  {
    titulo: "Senna vs Prost: A Maior Rivalidade da F1",
    resumo: "A história de uma das rivalidades mais intensas do automobilismo mundial.",
    conteudo: "Conteúdo completo aqui...",
    categoria: "historia",
    tipo: "video",
    imagem: "https://upload.wikimedia.org/wikipedia/commons/5/5c/Ayrton_Senna_McLaren.jpg",
    videoUrl: "https://www.youtube.com/embed/F1uZMwQ8Ylc",
    data: new Date("2024-03-22"),
    tempoLeitura: "8 min",
    curtidas: 2156,
    destaque: true,
    tags: ["Prost", "Rivalidade", "McLaren", "Ferrari"]
  },
  {
    titulo: "GP do Brasil 1991: A Vitória em Casa",
    resumo: "Senna conquistou sua primeira vitória no Brasil em Interlagos.",
    conteudo: "Conteúdo completo aqui...",
    categoria: "corridas",
    tipo: "video",
    imagem: "https://upload.wikimedia.org/wikipedia/commons/2/2e/Senna_Brazil_1991.jpg",
    videoUrl: "https://www.youtube.com/embed/0yDGBOY27mE",
    data: new Date("1991-03-24"),
    tempoLeitura: "5 min",
    curtidas: 4521,
    destaque: true,
    tags: ["Brasil", "Interlagos", "1991", "Vitória"]
  },
  {
    titulo: "Os Números do Tricampeão",
    resumo: "Analisando as estatísticas impressionantes de Senna.",
    conteudo: "Conteúdo completo aqui...",
    categoria: "estatisticas",
    tipo: "foto",
    imagem: "https://upload.wikimedia.org/wikipedia/commons/9/9e/Senna_wins_1991_US_GP.jpg",
    data: new Date("2024-05-01"),
    tempoLeitura: "3 min",
    curtidas: 743,
    destaque: false,
    tags: ["Estatísticas", "Números", "Vitórias", "Poles"]
  }
];

const seedDatabase = async () => {
  try {
    await connectDB();
    
    // Limpar coleção existente
    await Noticia.deleteMany();
    console.log('🗑️  Notícias anteriores removidas');
    
    // Inserir novas notícias
    const criadas = await Noticia.insertMany(noticiasSeed);
    console.log(`✅ ${criadas.length} notícias inseridas`);
    
    console.log('\n📊 Resumo:');
    console.log(`- Destaques: ${criadas.filter(n => n.destaque).length}`);
    console.log(`- Vídeos: ${criadas.filter(n => n.tipo === 'video').length}`);
    console.log(`- Fotos: ${criadas.filter(n => n.tipo === 'foto').length}`);
    
    process.exit();

  } catch (error) {
    console.error('❌ Erro:', error);
    process.exit(1);
  }
};

seedDatabase();