module.exports = (req, res) => {
  // Enable CORS
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed' });
    return;
  }

  const { markdown } = req.body || {};

  if (!markdown) {
    res.status(400).json({ error: 'Markdown content is required' });
    return;
  }

  // Return the markdown for client-side processing
  res.json({
    success: true,
    markdown: markdown,
    processed: true
  });
};
