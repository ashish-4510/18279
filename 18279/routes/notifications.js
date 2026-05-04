const express = require('express');
const authenticate = require('../middleware/authenticate');

const router = express.Router();

router.get('/notifications', authenticate, (req, res) => {
  res.status(200).json({
    notifications: [
      {
        ID: 'd146095a-0d86-4a34-9e69-3900a14576bc',
        Type: 'Result',
        Message: 'mid-sem',
        Timestamp: '2026-04-22 17:51:30'
      },
      {
        ID: 'b283218f-ea5a-4b7c-93a9-1f2f240d64be',
        Type: 'Placement',
        Message: 'CSX corporation hiring',
        Timestamp: '2026-04-22 17:51:18'
      },
      {
        ID: '81589ada-0ad3-4f77-9554-f52fb558e09d',
        Type: 'Event',
        Message: 'farewell',
        Timestamp: '2026-04-22 17:51:06'
      },
      {
        ID: '00e5513a-142b-4bbc-8678-eefec65e1ede',
        Type: 'Result',
        Message: 'mid-sem',
        Timestamp: '2026-04-22 17:50:54'
      },
      {
        ID: 'ea836726-c25e-4f21-a72f-544a6af8a37f',
        Type: 'Result',
        Message: 'project-review',
        Timestamp: '2026-04-22 17:50:42'
      },
      {
        ID: '003cb427-8fc6-47f7-bb00-be228f6b0d2c',
        Type: 'External',
        Message: 'interview',
        Timestamp: '2026-04-22 17:50:30'
      },
      {
        ID: 'e5c4f2e0-31bf-44d0-8f02-72fd59e98918',
        Type: 'Result',
        Message: 'project-review',
        Timestamp: '2026-04-22 17:50:18'
      },
      {
        ID: '1cfce5ee-ad37-4894-8946-d706727176a5',
        Type: 'Event',
        Message: 'tech-fest',
        Timestamp: '2026-04-22 17:50:06'
      },
      {
        ID: 'cf2885a6-45ac-4ba0-b548-6e9e94dc52c8',
        Type: 'Result',
        Message: 'project-review',
        Timestamp: '2026-04-22 17:49:54'
      },
      {
        ID: '8a7412bd-6605-4d09-8501-a37f11cc848b',
        Type: 'Placement',
        Message: 'Advanced Micro Devices Inc. hiring',
        Timestamp: '2026-04-22 17:49:42'
      }
    ]
  });
});

module.exports = router;
