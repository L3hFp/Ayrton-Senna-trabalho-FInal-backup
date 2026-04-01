const express = require('express');
const router = express.Router();
const {
  getNoticias,
  getNoticia,
  criarNoticia,
  atualizarNoticia,
  deletarNoticia,
  curtirNoticia
} = require('../controllers/noticiasController');

router.get('/', getNoticias);
router.get('/:id', getNoticia);
router.post('/', criarNoticia);
router.put('/:id', atualizarNoticia);
router.delete('/:id', deletarNoticia);
router.post('/:id/curtir', curtirNoticia);

module.exports = router;