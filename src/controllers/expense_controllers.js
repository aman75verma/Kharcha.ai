const Expense = require("../models/expense")

//function to get all expenses
//ROUTE: GET/api/expenses
exports.getExpenses = async(req,res)=>{
    try{
        const expenses = await Expense.find();
        return res.status(200).json({
            success :true,
            data :expenses,
            count:expenses.length
        });
    }
    catch(err){
        return res.status(500).json({
            success:false,
            error : "Server error"
        });
    }
};

//function to add new responses
//route POST/api/expenses
exports.addExpense = async(req,res)=>{
    try{
        const {text,amount} = req.body;
        const new_expense = Expense.create(req.body)
        return res.status(200).json({
            success:true,
            data:new_expense
        });
    }
    catch(err){
        if(error.name === "Validation Error"){
            return res.status(400).json({
                success:false,
                error: "Please provide all required fields"
            });
        }

        return res.status(500).json({
            success:false,
            error: "Server Error"
        })

    }
}


//deleting an expense
//Route DELETE/api/expenses/:id
exports.deleteExpense = async(req,res)=>{
    try {
        const expense = await Expense.findById(req.params.id);
        if(!expense){
            return res.status(404).json({
                success:false,
                error: "No expense found"
            });
        }
        await expense.deleteOne();
        return res.status(200).json({
            success:true,
            message:"Successfully deleted your expense."
        });
    } catch(err){
        return res.status(500).json({
            success:false,
            error:"Server Error"
        });

    }
}