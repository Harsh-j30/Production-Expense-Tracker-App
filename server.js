const express = require('express');
const cors = require('cors');
const morgan = require('morgan')
const dotenv = require('dotenv')
const colors = require('colors');
const connectDb = require('./config/connectDB');
const userRoutes = require('./routes/userRoute')
const  transectionRoute = require('./routes/transactionRoute')
//const path = require('path');

// config dotenv file 
dotenv.config();

//database connection
connectDb();

// app is an expres object 
const app = express()

// middleware 
app.use(cors())
app.use(morgan('dev'))
app.use(express.json())

//Routes
//users route 
app.use('/api/v1/users', userRoutes);
//transection route
app.use('/api/v1/transections',transectionRoute)


//port
const PORT = process.env.PORT || 5000;

//listen server 
app.listen(PORT,()=>{
    console.log(`Server is Running on : http:/localhost:${PORT}`.bgCyan.black);
})