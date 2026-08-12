const express = require('express')
const cors = require('cors')

const app = express()

//Config JSON response
app.use(express.json())

//Solve Cors
app.use(cors({ credentials: true, origin: 'http://localhost:3000'}))

//Pubic Folder
app.use(express.static('public'))

//Routes

app.listen(3000)