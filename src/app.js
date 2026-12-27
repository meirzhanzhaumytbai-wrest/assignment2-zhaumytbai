const express = require('express');
const requestId = require('./middleware/requestId');
const logger = require('./middleware/logger');
const expensesRouter = require('./routes/expenses.routes');
const notFound = require('./middleware/notFound');
const errorHandler = require('./middleware/errorHandler');

const app = express();

app.use(requestId);
app.use(logger);
app.use(express.json());

app.route('/')
  .get((req, res) => {
    res.status(200).json({
      name: 'Expenses API',
      version: '2.0.0',
      description: 'Web Technologies 2 - Assignment 2 (Express MVC)'
    });
  })
  .all((req, res) => {
    res.set('Allow', 'GET');
    res.status(405).json({
      error: { status: 405, message: `Method ${req.method} not allowed` }
    });
  });

app.use('/api/expenses', expensesRouter);

app.use(notFound);
app.use(errorHandler);

module.exports = app;
