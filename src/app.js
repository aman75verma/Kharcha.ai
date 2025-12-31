// Here is my Express app, here are my routes, and here is how I parse JSON."
const express = require('express');
const app = express();
const cors = require('cors');
const expenseRoutes = require('./routes/expenseRoutes');
const path = require('path');

//useful middlwares..
app.use(cors()); //allow fronted access
app.use(express.json()); 


// app.get('/' , (req,res) => {res.end("Hello from Server")});
app.use(express.static(path.join(__dirname ,".." ,"public")));
// app.use(express.static("C:\Users\ammua\Desktop\Kharcha.ai\public"));
//Routes-Mounting
app.use('/api/expenses',expenseRoutes);



module.exports = app;

