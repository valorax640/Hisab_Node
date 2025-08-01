// controllers/notificationController.js
const admin = require('../config/firebaseAdmin');

const sendPushNotification = async (req, res) => {
    const { token, title, body, imageUrl, screen } = req.body;

    const message = {
        token,
        notification: {
            title,
            body,
            image: imageUrl, // Add this if you want to show image
        },
        data: {
            screen: screen || '', // Use this to pass screen name or any payload
        },
    };

    try {
        const response = await admin.messaging().send(message);
        res.status(200).json({ success: true, response });
    } catch (error) {
        console.error('FCM Error:', error);
        res.status(500).json({ success: false, error: error.message });
    }
};


const broadcastNotification = async (req, res) => {
    const { title, body, imageUrl, screen } = req.body;

    const message = {
        notification: {
            title,
            body,
            image: imageUrl,
        },
        data: {
            screen: screen || '',
        },
        topic: 'all',
    };

    try {
        const response = await admin.messaging().send(message);
        res.status(200).json({ success: true, response });
    } catch (error) {
        console.error('Broadcast Error:', error);
        res.status(500).json({ success: false, error: error.message });
    }
};


module.exports = { sendPushNotification, broadcastNotification };
