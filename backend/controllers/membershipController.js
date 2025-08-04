const users = require('../data/users');
const memberOffers = require('../data/memberOffers');

exports.getMemberOffers = (req, res) => {
  const email = req.query.email || req.body.email;
  if (!email) {
    return res.status(400).json({ error: 'Email is required to view member offers.' });
  }
  const user = users.find(u => u.email === email);
  if (!user || !user.isMember) {
    return res.status(401).json({ error: 'Please sign in to view member offers.' });
  }
  res.json({ offers: memberOffers });
}; 