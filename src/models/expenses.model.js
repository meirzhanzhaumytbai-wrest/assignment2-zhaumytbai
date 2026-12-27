const fs = require('fs/promises');
const path = require('path');
const crypto = require('crypto');

const DATA_FILE = path.join(__dirname, '..', '..', 'data', 'expenses.json');

async function readAll() {
  const raw = await fs.readFile(DATA_FILE, 'utf-8');
  return JSON.parse(raw);
}

async function writeAll(items) {
  await fs.writeFile(DATA_FILE, JSON.stringify(items, null, 2), 'utf-8');
}

function validate(data, isPartial = false) {
  const errors = [];

  if (!isPartial || 'title' in data) {
    if (typeof data.title !== 'string' || data.title.trim() === '') {
      errors.push('title is required and must be a non-empty string');
    }
  }

  if (!isPartial || 'amount' in data) {
    if (typeof data.amount !== 'number' || Number.isNaN(data.amount) || data.amount <= 0) {
      errors.push('amount is required and must be a positive number');
    }
  }

  if (!isPartial || 'category' in data) {
    if (typeof data.category !== 'string' || data.category.trim() === '') {
      errors.push('category is required and must be a non-empty string');
    }
  }

  return errors;
}

async function findAll(filterCategory) {
  const items = await readAll();
  if (!filterCategory) return items;
  return items.filter(
    (item) => item.category && item.category.toLowerCase() === filterCategory.toLowerCase()
  );
}

async function findById(id) {
  const items = await readAll();
  return items.find((item) => String(item.id) === String(id)) || null;
}

async function create(data) {
  const items = await readAll();
  const newItem = {
    id: crypto.randomUUID(),
    ...data,
    createdAt: new Date().toISOString()
  };
  items.push(newItem);
  await writeAll(items);
  return newItem;
}

async function update(id, data, isPartial = false) {
  const items = await readAll();
  const index = items.findIndex((item) => String(item.id) === String(id));
  if (index === -1) return null;

  const updated = isPartial
    ? { ...items[index], ...data, id: items[index].id }
    : { id: items[index].id, ...data, createdAt: items[index].createdAt };

  items[index] = updated;
  await writeAll(items);
  return updated;
}

async function remove(id) {
  const items = await readAll();
  const index = items.findIndex((item) => String(item.id) === String(id));
  if (index === -1) return false;

  items.splice(index, 1);
  await writeAll(items);
  return true;
}

module.exports = {
  validate,
  findAll,
  findById,
  create,
  update,
  remove
};
