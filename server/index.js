const express = require('express')
const cors = require('cors')


const app = express()
const port = 3000

const transactions = [{
  transaction: "1",
  description: "Hello"
}]

app.use(cors())

app.get('/', (req, res) => {
  res.send(transactions)
})

app.post('/', (req, res) => {
  console.log(req.body)
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
