const Expense = require("../models/expense")

//function to search expenses by name
// GET/api/expenses/?name=rent
exports.getExpensesByName = async(req,res)=>{
    try{
    const {q} = req.query;
    if(!q) return res.status(400).json({success:false , error:"Please provide a name to search!"})
    
    // const expensesByName = await Expense.find({name : name}).exec();
    const expensesByName = await Expense.find({
        $or: [
                { title: { $regex: q, $options: 'i' } },
                { category: { $regex: q, $options: 'i' } }
            ]

    });
    
    if(expensesByName.length === 0) return res.status(404).json({
        success:false,
        error : 'No matching expenses found'
    });

    return res.status(200).json({
        success:true,
        data:expensesByName,
        count:expensesByName.length
    });
    }catch(error){
        return res.status(500).json({
            success:false,
            error: "Server Error"
        });
    }

};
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
        const new_expense = Expense.create(req.body)
        return res.status(200).json({
            success:true,
            data:new_expense
        });
    }
    catch(error){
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