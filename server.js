// server.js
const express = require('express');
const app = express();
const notificationRoutes = require('./routes/notificationRoutes');

app.use(express.json());
app.use('/api', notificationRoutes); // Mount route at /api/notify

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`FCM backend running at http://localhost:${PORT}`);
});
