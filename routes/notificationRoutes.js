// routes/notificationRoutes.js
const express = require('express');
const router = express.Router();
const { sendPushNotification, broadcastNotification } = require('../controllers/notificationController');

// POST /api/notify
router.post('/notify', sendPushNotification);
router.post('/broadcast', broadcastNotification);    

module.exports = router;
