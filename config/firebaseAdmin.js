// config/firebaseAdmin.js
const admin = require('firebase-admin');
const serviceAccount = require('../firebase/hisabkitab-ff054-firebase-adminsdk-fbsvc-8843be6e7a.json'); 

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
});

module.exports = admin;
