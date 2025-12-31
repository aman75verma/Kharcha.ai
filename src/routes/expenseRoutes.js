const express = require('express');
const router = express.Router();

const {
    getExpenses,
    addExpense,
    deleteExpense
} = require('../controllers/expense_controllers');


// ( /api/expenses )
router.route('/')
   .get(getExpenses)
   .post(addExpense);

// ( /api/expenses/:id )
router.route('/:id')
   .delete(deleteExpense);

module.exports = router;
