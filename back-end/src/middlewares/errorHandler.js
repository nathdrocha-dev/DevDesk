const AppError = require("../errors/AppError");

function errorHandler(error, req, res, next) {
  if (res.headersSent) {
    return next(error);
  }

  if (error.type === "entity.parse.failed") {
    return res.status(400).json({ message: "JSON inválido" });
  }

  if (error.type === "entity.too.large") {
    return res.status(413).json({
      message: "JSON excede o tamanho permitido",
    });
  }

  if (error instanceof AppError) {
    if (
      Number.isInteger(error.statusCode) &&
      error.statusCode >= 400 &&
      error.statusCode <= 599
    ) {
      return res.status(error.statusCode).json({ message: error.message });
    }
  }

  console.error("Erro interno do servidor:", error);
  return res.status(500).json({ message: "Erro interno do servidor" });
}

module.exports = errorHandler;
