const express = require('express')
const router = express.Router()
const admin = require('firebase-admin')

// Initialize Firebase Admin in utils/firebase.js and import here
const { verifyIdToken } = require('../utils/firebase')

router.post('/verify', async (req,res)=>{
  try{
    const { idToken } = req.body
    if(!idToken) return res.status(400).send({error:'idToken required'})
    const user = await verifyIdToken(idToken)
    return res.send({user})
  }catch(e){
    console.error(e); res.status(401).send({error:'Invalid token'})
  }
})

module.exports = router
