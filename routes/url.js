const express = require('express');
const { handleGenerateNewShortUrl, handleGetAnalytics } = require('../controllers/url');
//creating the router 
const router = express.Router();

router.post('/',handleGenerateNewShortUrl);

router.get('/analytics/:shortId', handleGetAnalytics);
module.exports = router;