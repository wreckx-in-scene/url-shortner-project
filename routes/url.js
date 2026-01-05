const express = require('express');
const { handleGenerateNewShortUrl } = require('../controllers/url');
//creating the router 
const router = express.Router();

router.post('/',handleGenerateNewShortUrl);

module.exports = router;