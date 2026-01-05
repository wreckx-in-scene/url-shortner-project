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
    });

    return res.json({ id: shortId });
  } catch(err) {
    return res.status(500).json({ error: 'Failed to create short URL', message: err.message });
  }
}

module.exports = {
  handleGenerateNewShortUrl,

}