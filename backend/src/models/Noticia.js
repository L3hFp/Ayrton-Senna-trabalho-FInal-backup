const mongoose = require('mongoose');

const noticiaSchema = new mongoose.Schema({
  titulo: {
    type: String,
    required: true,
    trim: true
  },
  resumo: {
    type: String,
    required: true,
    trim: true
  },
  conteudo: {
    type: String,
    required: true
  },
  categoria: {
    type: String,
    required: true,
    enum: ['historia', 'corridas', 'instituto', 'estatisticas', 'midia']
  },
  tipo: {
    type: String,
    enum: ['foto', 'video', 'artigo'],
    default: 'artigo'
  },
  imagem: {
    type: String,
    required: true
  },
  videoUrl: {
    type: String,
    default: null
  },
  data: {
    type: Date,
    required: true,
    default: Date.now
  },
  tempoLeitura: {
    type: String,
    default: '5 min'
  },
  curtidas: {
    type: Number,
    default: 0
  },
  destaque: {
    type: Boolean,
    default: false
  },
  linkExterno: {
    type: String,
    default: null
  }
}, {
  timestamps: true
});

// Índices úteis
noticiaSchema.index({ categoria: 1, createdAt: -1 });
noticiaSchema.index({ destaque: 1 });

module.exports = mongoose.model('Noticia', noticiaSchema);