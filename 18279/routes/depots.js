const express = require('express');
const authenticate = require('../middleware/authenticate');

const router = express.Router();

router.get('/depots', authenticate, (req, res) => {
  res.status(200).json({
    depots: [
      { ID: 1, MechanicHours: 60 },
      { ID: 2, MechanicHours: 135 },
      { ID: 3, MechanicHours: 188 },
      { ID: 4, MechanicHours: 97 },
      { ID: 5, MechanicHours: 164 }
    ]
  });
});

module.exports = router;
