const mongoose = require("mongoose");

const connectDb = async () => {
  try { // try to connect if fails dont to unexpected behaviour just throw the error 
    const connect = await mongoose.connect(process.env.CONNECTION_STRING);
    console.log(
      "Database connected",
      connect.connection.host,
      connect.connection.name
    );
  } catch (err) {
    console.log("connection error");
    
    console.log(err);
    process.exit(1);
  }
};

module.exports = connectDb;
