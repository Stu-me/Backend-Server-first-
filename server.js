const express = require('express');
const connectDb  = require('./config/dbconnection');
const errorHandler = require('./middlewares/errorHandler');
const dotenv = require('dotenv').config()

connectDb(); // this is a function that makes one time connection to the particular database 
// this connection made one time and it will be connected the moment node runs ans the line connectDb() is executed
const app = express();

const port = process.env.PORT;


app.use(express.json())
app.use('/api/contacts',require('./routes/contactRoutes'));
app.use('/api/user',require('./routes/userRoutes'));
app.use(errorHandler);
// route specific middleware and the middleware is imported 
app.listen(port,()=>{
    console.log(`server started running at ${port}`);
})