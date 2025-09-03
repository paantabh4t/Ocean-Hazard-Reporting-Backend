import dotenv from "dotenv"

import express from "express"

const app = express()
const port = 4000

app.get('/', (req,res) => {
    res.send('hello world')
})
app.get('/login', (req,res) => {
    res.send('login page')
})

app.listen(process.env.PORT, () => {
    console.log(`app listening on port ${port}`)
})