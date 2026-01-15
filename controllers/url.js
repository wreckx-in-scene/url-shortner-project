const { nanoid } = require('nanoid')
const URL = require('../models/url');

async function handleGenerateNewShortUrl(req, res) {
  const body = req.body;
  
  console.log('Received body:', body);
  console.log('body.url:', body.url);
  
  if (!body.url) {
    return res.status(400).json({ error: 'URL is required' });
  }

  try {
    const shortId = nanoid(8);
    
    await URL.create({
      shortId: shortId,
      redirectURL: body.url,
      createdBy: req.user._id,
    });

    const allUrls = await URL.find({});
    return res.render('home' , {
      id : shortId,
      urls : allUrls
    })
  } catch(err) {
    return res.status(500).json({ error: 'Failed to create short URL', message: err.message });
  }
}

//handler function to handle analytics
async function handleGetAnalytics(req, res) {
  const shortId = req.params.shortId;
  
  try {
    const result = await URL.findOne({ shortId });
    
    // Check if URL exists
    if (!result) {
      return res.status(404).json({ error: 'Short URL not found' });
    }
    
    return res.json({
      totalClicks: result.visitHistory.length,
      analytics: result.visitHistory,
    });
  } catch(err) {
    return res.status(500).json({ error: 'Server error', message: err.message });
  }
}

module.exports = {
  handleGenerateNewShortUrl,
  handleGetAnalytics
}