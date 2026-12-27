const expenseModel = require('../models/expenses.model');

async function getAll(req, res) {
  const items = await expenseModel.findAll(req.query.category);
  res.status(200).json({ count: items.length, data: items });
}

async function getById(req, res) {
  const item = await expenseModel.findById(req.params.id);
  if (!item) {
    return res.status(404).json({
      error: { status: 404, message: 'Expense not found' }
    });
  }
  res.status(200).json({ data: item });
}

async function create(req, res) {
  const created = await expenseModel.create(req.body);
  res.set('Location', `/api/expenses/${created.id}`);
  res.status(201).json({ data: created });
}

async function replace(req, res) {
  const updated = await expenseModel.update(req.params.id, req.body, false);
  if (!updated) {
    return res.status(404).json({
      error: { status: 404, message: 'Expense not found' }
    });
  }
  res.status(200).json({ data: updated });
}

async function patch(req, res) {
  const updated = await expenseModel.update(req.params.id, req.body, true);
  if (!updated) {
    return res.status(404).json({
      error: { status: 404, message: 'Expense not found' }
    });
  }
  res.status(200).json({ data: updated });
}

async function remove(req, res) {
  const deleted = await expenseModel.remove(req.params.id);
  if (!deleted) {
    return res.status(404).json({
      error: { status: 404, message: 'Expense not found' }
    });
  }
  res.status(204).send();
}

module.exports = {
  getAll,
  getById,
  create,
  replace,
  patch,
  remove
};
