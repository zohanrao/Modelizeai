// Firebase Admin initialization
const admin = require('firebase-admin')
let initialized = false

function initFirebase(){
  if(initialized) return
  const cred = process.env.FIREBASE_SERVICE_ACCOUNT_JSON
  if(!cred) {
    console.warn('FIREBASE_SERVICE_ACCOUNT_JSON not found in env — auth verify will not work until set.')
    return
  }
  const serviceAccount = JSON.parse(cred)
  admin.initializeApp({ credential: admin.credential.cert(serviceAccount) })
  initialized = true
}

async function verifyIdToken(idToken){
  initFirebase()
  if(!admin.apps.length) throw new Error('Firebase not initialized')
  const decoded = await admin.auth().verifyIdToken(idToken)
  return decoded
}

module.exports = { initFirebase, verifyIdToken }
