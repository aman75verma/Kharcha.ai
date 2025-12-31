// "Okay, load the environment variables, take that app, connect to MongoDB, and open Port 5000."

require('dotenv').config();
const app = require('./app');
const connectDB = require('./config/db');
const PORT = process.env.PORT 




connectDB(); //prevents server from accepting req if db is down
app.listen(PORT , () => console.log(`Server-${process.env.NODE_ENV} mode is live and running on ${PORT}`));