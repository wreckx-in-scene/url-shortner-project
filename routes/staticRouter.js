const express = require('express');
const URL = require('../models/url');

const router = express.Router();

//get request to render the ui
router.get('/' , async (req,res) => {
  const allUrls = await URL.find({});
  return res.render('home' , {
    urs : allUrls
  });
})
module.exports = router;