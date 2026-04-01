const Noticia = require('../models/Noticia');

// Listar todas
exports.getNoticias = async (req, res) => {
  try {
    const { categoria, busca, destaque } = req.query;
    
    let query = {};
    if (categoria && categoria !== 'todas') query.categoria = categoria;
    if (destaque === 'true') query.destaque = true;
    if (busca) {
      query.$or = [
        { titulo: { $regex: busca, $options: 'i' } },
        { resumo: { $regex: busca, $options: 'i' } }
      ];
    }

    const noticias = await Noticia.find(query).sort({ createdAt: -1 });
    
    res.json({
      sucesso: true,
      quantidade: noticias.length,
      dados: noticias
    });
  } catch (error) {
    res.status(500).json({ sucesso: false, erro: error.message });
  }
};

// Buscar uma
exports.getNoticia = async (req, res) => {
  try {
    const noticia = await Noticia.findById(req.params.id);
    if (!noticia) {
      return res.status(404).json({ sucesso: false, mensagem: 'Não encontrada' });
    }
    res.json({ sucesso: true, dados: noticia });
  } catch (error) {
    res.status(500).json({ sucesso: false, erro: error.message });
  }
};

// Criar
exports.criarNoticia = async (req, res) => {
  try {
    const noticia = await Noticia.create(req.body);
    res.status(201).json({ sucesso: true, dados: noticia });
  } catch (error) {
    res.status(400).json({ sucesso: false, erro: error.message });
  }
};

// Atualizar
exports.atualizarNoticia = async (req, res) => {
  try {
    const noticia = await Noticia.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!noticia) {
      return res.status(404).json({ sucesso: false, mensagem: 'Não encontrada' });
    }
    res.json({ sucesso: true, dados: noticia });
  } catch (error) {
    res.status(400).json({ sucesso: false, erro: error.message });
  }
};

// Deletar
exports.deletarNoticia = async (req, res) => {
  try {
    const noticia = await Noticia.findByIdAndDelete(req.params.id);
    if (!noticia) {
      return res.status(404).json({ sucesso: false, mensagem: 'Não encontrada' });
    }
    res.json({ sucesso: true, mensagem: 'Deletada com sucesso' });
  } catch (error) {
    res.status(500).json({ sucesso: false, erro: error.message });
  }
};

// Curtir
exports.curtirNoticia = async (req, res) => {
  try {
    const noticia = await Noticia.findByIdAndUpdate(
      req.params.id,
      { $inc: { curtidas: 1 } },
      { new: true }
    );
    if (!noticia) {
      return res.status(404).json({ sucesso: false, mensagem: 'Não encontrada' });
    }
    res.json({ sucesso: true, curtidas: noticia.curtidas });
  } catch (error) {
    res.status(500).json({ sucesso: false, erro: error.message });
  }
};