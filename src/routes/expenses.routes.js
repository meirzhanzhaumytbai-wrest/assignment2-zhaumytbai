const express = require('express');
const controller = require('../controllers/expenses.controller');
const validate = require('../middleware/validate');

const router = express.Router();

function methodNotAllowed(allowed) {
  return (req, res) => {
    res.set('Allow', allowed);
    res.status(405).json({
      error: { status: 405, message: `Method ${req.method} not allowed` }
    });
  };
}

router.route('/')
  .get(controller.getAll)
  .post(validate(false), controller.create)
  .all(methodNotAllowed('GET, POST'));

router.route('/:id')
  .get(controller.getById)
  .put(validate(false), controller.replace)
  .patch(validate(true), controller.patch)
  .delete(controller.remove)
  .all(methodNotAllowed('GET, PUT, PATCH, DELETE'));

module.exports = router;
