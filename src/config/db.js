const mongoose = require('mongoose');
const connectDB = async() => {
    try{
        const conn = await mongoose.connect(process.env.MONGO_URI);
        console.log(`Mongo DB connected : ${conn.connection.host}`);
    } catch(error) {
        console.error(error.message);
        process.exit(1); //due to error not by intention(1)
    }
};

module.exports = connectDB;

// process.env //env variables
// process.argv //cli flags passed when node starts
// process.cwd() //current working directory
// process.uptime() //particular req
// process.memoryUsage() //debugging memory leaks(server crash)
// process.on(event,callback) //event handler

// conn.connection.readyState //0 = Disconnected, 1 = Connected, 2 = Connecting, 3 = Disconnecting.
// conn.connection.name //name of my db
// conn.connection.close()
// conn.disconnect() //entire shutdown
// conn.connection.host //host add
