const express = require("express")
const cors = require("cors")
const router = require("./routes")
require("dotenv").config()
require('./db.config')

const server = new express()
server.use(cors)
server.use(express.json())
server.use(router)

const PORT = 3000 || process.env.PORT
server.listen(PORT,()=>{
    console.log(`server is listening to the ${PORT}`)
})