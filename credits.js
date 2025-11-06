const express = require('express')
const router = express.Router()

// NOTE: This is a placeholder. Connect to Firestore or DB to persist credits per user.
let userCredits = {} // { uid: credits }

router.get('/:uid', (req,res)=>{
  const uid = req.params.uid
  res.send({credits: userCredits[uid]||3})
})

router.post('/use', (req,res)=>{
  const { uid } = req.body
  if(!uid) return res.status(400).send({error:'uid required'})
  userCredits[uid] = (userCredits[uid]||3) - 1
  res.send({credits: userCredits[uid]})
})

module.exports = router
