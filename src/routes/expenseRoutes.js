const express = require('express');
const router = express.Router();

const {
    getExpenses,
    addExpense,
    deleteExpense,
    getExpensesByName
} = require('../controllers/expense_controllers');


// ( /api/expenses )
router.route('/')
   .get(getExpenses)
   .post(addExpense);

// ( /api/expenses/:id )
router.get('/search', getExpensesByName)

router.route('/:id')
   .delete(deleteExpense);

// (/api/expenses/search?q=rent)
module.exports = router;
