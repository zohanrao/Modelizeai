const express = require('express')
const router = express.Router()
const replicate = require('../utils/replicateAPI')

router.post('/', async (req,res)=>{
  try{
    const { image_b64, filename, category, style, model_type } = req.body
    if(!image_b64) return res.status(400).send({error:'image_b64 required'})
    // call replicate util - returns { result_b64 } or { result_url }
    const out = await replicate.generateMockup(image_b64, { filename, category, style, model_type })
    return res.json(out)
  }catch(e){
    console.error(e); res.status(500).send({error: e.message||e})
  }
})

module.exports = router
