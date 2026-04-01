const errorHandler = (err, req, res, next) => {
  console.error(err);
  
  res.status(err.status || 500).json({
    sucesso: false,
    mensagem: err.message || 'Erro no servidor'
  });
};

module.exports = errorHandler;