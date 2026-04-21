module.exports = async (req, res) => {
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

  const event = req.body?.meta?.event_name;

  if (event === 'order_created') {
    console.log('License created for order:', req.body?.data?.id);
    res.status(200).json({ received: true });
    return;
  }

  res.status(200).json({ received: true });
};
