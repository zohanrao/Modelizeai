const express = require('express')
const cors = require('cors')
const bodyParser = require('body-parser')
require('dotenv').config()
const generateRoute = require('./routes/generate')
const authRoute = require('./routes/auth')
const creditsRoute = require('./routes/credits')

const app = express()
app.use(cors())
app.use(bodyParser.json({limit:'30mb'}))

app.use('/api/generate', generateRoute)
app.use('/api/auth', authRoute)
app.use('/api/credits', creditsRoute)

app.get('/', (req,res)=>res.send('Modelize.ai backend running'))

const PORT = process.env.PORT || 3000
app.listen(PORT, ()=>console.log('Server listening on', PORT))
