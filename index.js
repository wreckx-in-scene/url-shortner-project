const express = require("express");
const { connectToMongoDB } = require("./connection");
const urlRoute = require('./routes/url');

const app = express();
const PORT = 8001;

//middleware to parse JSON
app.use(express.json());
//connecting to mongodb
connectToMongoDB().then(()=>console.log('Connected to Mongo DB')).catch((err) => console.log(err));

app.use('/url' , urlRoute);
app.listen(PORT, ()=>console.log(`Server started at PORT : ${PORT}`));