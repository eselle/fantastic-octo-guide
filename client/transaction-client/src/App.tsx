import { useEffect, useState } from 'react'
import './App.css'
const API = "http://localhost:3000/"

function App() {
  const [resultTransactions, setResultTransactions] = useState()

  const [formData, setFormData] = useState({
    amount: "",
    description: ""
  })
  
  const submitTransaction = async () => {
    const result = await fetch(API, {
      method: "POST",
      body: formData
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    console.log(formData)
    submitTransaction()
  }

  const handleInputChange = (e) => {
    console.log(e.target.value)

    setFormData((prevState) => {
      return { 
        ...prevState,
        [e.target.name]: e.target.value 
      }
    })
  }

  useEffect(() => {
    const fetchData = async () => {
      const response = await fetch(API)

      console.log(response.body)
    }
    if (!resultTransactions) {
      fetchData()
    }
  }, [])

  return (
    <>
      <section id="center">
        <form onSubmit={handleSubmit} style={ { display: "flex", flexDirection: "column" }}>
          <span>
            <label>Amount</label>
            <input type="text" name="amount" onChange={handleInputChange} value={formData.amount}></input>
          </span>
          <span>
            <label>Description</label>
            <input type="text" name="description" onChange={handleInputChange} value={formData.description}></input>
          </span>
          <button type="submit">Send</button>
        </form>
      </section>
    </>
  )
}

export default App
