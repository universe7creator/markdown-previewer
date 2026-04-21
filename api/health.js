module.exports = (req, res) => {
  res.json({
    status: 'healthy',
    service: 'markdown-previewer',
    timestamp: new Date().toISOString()
  });
};
