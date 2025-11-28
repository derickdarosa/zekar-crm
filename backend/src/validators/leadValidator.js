const { body } = require('express-validator');

const leadValidation = {
  create: [
    body('name')
      .trim()
      .notEmpty().withMessage('Nome é obrigatório')
      .isLength({ min: 3 }).withMessage('Nome deve ter pelo menos 3 caracteres'),
    
    body('phone')
      .trim()
      .notEmpty().withMessage('Telefone é obrigatório'),
    
    body('captured_at')
      .notEmpty().withMessage('Data de captura é obrigatória')
      .isISO8601().withMessage('Data inválida'),
    
    body('niche')
      .trim()
      .notEmpty().withMessage('Nicho é obrigatório'),
    
    body('city')
      .trim()
      .notEmpty().withMessage('Cidade é obrigatória'),
    
    body('state')
      .trim()
      .notEmpty().withMessage('Estado é obrigatório')
      .isLength({ min: 2, max: 2 }).withMessage('Estado deve ter 2 caracteres'),
    
    body('website')
      .optional({ checkFalsy: true })
      .trim()
      .isURL().withMessage('URL inválida'),
    
    body('status')
      .optional()
      .isIn(['new', 'contacted', 'qualified', 'converted', 'lost'])
      .withMessage('Status inválido')
  ],

  update: [
    body('name')
      .optional()
      .trim()
      .isLength({ min: 3 }).withMessage('Nome deve ter pelo menos 3 caracteres'),
    
    body('phone')
      .optional()
      .trim(),
    
    body('captured_at')
      .optional()
      .isISO8601().withMessage('Data inválida'),
    
    body('niche')
      .optional()
      .trim(),
    
    body('city')
      .optional()
      .trim(),
    
    body('state')
      .optional()
      .trim()
      .isLength({ min: 2, max: 2 }).withMessage('Estado deve ter 2 caracteres'),
    
    body('website')
      .optional({ checkFalsy: true })
      .trim()
      .isURL().withMessage('URL inválida'),
    
    body('status')
      .optional()
      .isIn(['new', 'contacted', 'qualified', 'converted', 'lost'])
      .withMessage('Status inválido')
  ]
};

module.exports = leadValidation;
