console.log("say hello to this world");
console.log("hi");
require('dotenv').config()
const express = require('express')

const app = express()
const port = 5000

app.get('/', (req, res) => {
  res.send('welcome to the jungle')
})

app.get('/twitter', (req,res) =>{
  res.send('mahimacom')
})
app.get('/login',(req,res) =>{
  res.send('<h1>please login the given form</h1>')

})
app.get('/youtube',(req,res) =>{
  res.send('<h1>welcome to our video sharing</h1>')
})
app.listen(process.env.PORT, () => {

  console.log(`Example app listening on port ${port}`)
})
