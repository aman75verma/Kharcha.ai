// "Expense" looks like in your database
const mongoose = require('mongoose');
const expenseSchema = new mongoose.Schema({
    amount: {
        type: Number,
        required: [true, 'Please add a transaction amount']
    },
    category: {
        type: String,
        required: [true, 'Please select a category'],
        trim: true
    },
    date: {
        type: Date,
        required: [true, 'Please choose a date'],
        default: Date.now
    },
    note: {
        type: String,
        trim: true,
        maxLength: 100 // Keeping notes short for now
    }
}, {
    timestamps: true // Automatically adds 'createdAt' and 'updatedAt'
});

module.exports = mongoose.model('Expense' , expenseSchema);