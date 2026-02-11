const { body, param, validationResult } = require('express-validator');

// Validation middleware
exports.validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      errors: errors.array().map(err => ({
        field: err.path,
        message: err.msg
      }))
    });
  }
  next();
};

// Movie validation rules
exports.movieValidationRules = () => {
  return [
    body('nome')
      .trim()
      .notEmpty().withMessage('Nome é obrigatório')
      .isLength({ max: 200 }).withMessage('Nome não pode ter mais de 200 caracteres'),
    body('descricao')
      .trim()
      .notEmpty().withMessage('Descrição é obrigatória')
      .isLength({ max: 2000 }).withMessage('Descrição não pode ter mais de 2000 caracteres'),
    body('urlVideo')
      .trim()
      .notEmpty().withMessage('URL do vídeo é obrigatória')
      .isURL().withMessage('URL do vídeo inválida'),
    body('imagemCapa')
      .trim()
      .notEmpty().withMessage('URL da imagem de capa é obrigatória')
      .isURL().withMessage('URL da imagem de capa inválida'),
    body('categoria')
      .trim()
      .notEmpty().withMessage('Categoria é obrigatória')
      .isIn(['acao', 'comedia', 'drama', 'terror', 'ficcao', 'romance', 'documentario'])
      .withMessage('Categoria inválida')
  ];
};

// Auth validation rules
exports.registerValidationRules = () => {
  return [
    body('name')
      .trim()
      .notEmpty().withMessage('Nome é obrigatório')
      .isLength({ max: 50 }).withMessage('Nome não pode ter mais de 50 caracteres'),
    body('email')
      .trim()
      .notEmpty().withMessage('Email é obrigatório')
      .isEmail().withMessage('Email inválido')
      .normalizeEmail(),
    body('password')
      .notEmpty().withMessage('Senha é obrigatória')
      .isLength({ min: 6 }).withMessage('Senha deve ter no mínimo 6 caracteres')
  ];
};

exports.loginValidationRules = () => {
  return [
    body('email')
      .trim()
      .notEmpty().withMessage('Email é obrigatório')
      .isEmail().withMessage('Email inválido')
      .normalizeEmail(),
    body('password')
      .notEmpty().withMessage('Senha é obrigatória')
  ];
};

// ID validation
exports.validateId = () => {
  return [
    param('id')
      .isMongoId().withMessage('ID inválido')
  ];
};