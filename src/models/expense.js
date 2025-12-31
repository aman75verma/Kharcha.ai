// "Lazy on input, heavy on processing."
// "Expense" looks like in your database
const mongoose = require('mongoose');
const expenseSchema = new mongoose.Schema({
    amount: {
        type: Number,
        required: [true, 'Please add a transaction amount']
    },
    title: {
        type: String,
        trim: true,
        required: [true, 'Please tell the reason'],
        maxLength: 100 // Keeping notes short for now
    },
    category: {
        type: String,
        trim: true
    },

    date: {
        type: Date,
        default: Date.now
    },
    currency : {
        type:String,
        default : "INR",
        uppercase:true
    },
    paymentMethod:{
        type:String,
        default: "UPI",
        enum: ['UPI' , 'Cash' , 'Card' , 'NetBanking' , 'Other']
    },

    category : {
        type : String,
        default: "AI-based"
    },

    merchantName:{
        type:String,
        trim:true
    },
    tags: {
        type : [String],
        default: []
    },
    isRecurring: {
        type:Boolean,
        default:false
    }
}, {
    timestamps: true // Automatically adds 'createdAt' and 'updatedAt'
});

expenseSchema.index({title:'text' , tags:'text'})

module.exports = mongoose.model('Expense' , expenseSchema);