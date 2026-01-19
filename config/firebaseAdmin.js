// config/firebaseAdmin.js
const admin = require('firebase-admin');
const serviceAccount = require('../firebase/hisabkitab-ff054-firebase-adminsdk-fbsvc-76eaf63e01.json'); 

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
});

module.exports = admin;
