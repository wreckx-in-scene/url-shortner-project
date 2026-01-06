const express = require("express");
const { connectToMongoDB } = require("./connection");
const urlRoute = require('./routes/url');
const URL = require("./models/url");

const app = express();
const PORT = 8001;

//middleware to parse JSON
app.use(express.json());
//connecting to mongodb
connectToMongoDB().then(()=>console.log('Connected to Mongo DB')).catch((err) => console.log(err));

app.use('/url' , urlRoute);

app.get('/:shortId' , async (req,res) => {
  const shortId = req.params.shortId;

  try{
    const entry = await URL.findOneAndUpdate(
      { shortId },
      {
        $push : {
          visitHistory : { timestamp: Date.now()}
        }
      }
    );

    if(!entry) {
      return res.status(404).json({ error: 'Short URL not found'});
    }

    res.redirect(entry.redirectURL);

  } 

  catch(err) {
    return res.status(500).json({ error : 'Server error', message: err.message});
  }

});

app.listen(PORT, ()=>console.log(`Server started at PORT : ${PORT}`));