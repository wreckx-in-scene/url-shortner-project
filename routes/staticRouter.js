const express = require('express');
const URL = require('../models/url');

const router = express.Router();

//get request to render the ui
router.get('/' , async (req,res) => {
  const allUrls = await URL.find({});
  return res.render('home' , {
    urs : allUrls
  });
});

router.get('/signup' , async(req,res)=>{
  return res.render('signup');
});

router.get('/login' , async(req,res) => {
  return res.render('login');
});
module.exports = router;