import React, { useState } from 'react'


export default function InpCol({ Expence, setExpence }) {
  let [inp, setInp] = useState('')
  let [prio, setPrio] = useState('4')
  let [amount, setAmount] = useState('')
  let [payment, setPayment] = useState('Online')
  let [dateTime, setDateTime] = useState('')
  let [description, setDescription] = useState('')

  function handleInp(event) {
    setInp(event.target.value)
  }

  function handlePrio(event) {
    setPrio(event.target.value)
  }

  function handleAmount(event) {
    setAmount(event.target.value)
  }

  function handlePayment(event) {
    setPayment(event.target.value)
  }

  function handleDateTime(event) {
    setDateTime(event.target.value)
  }

  function handleDescription(event) {
    setDescription(event.target.value)
  }

  function handleClick() {

    let obj = {
      id: Date.now(),
      name: inp,
      priority: prio,
      amount: amount || 0,
      payment,
      dateTime,
      description,
      status: false,
    }

    setExpence([...Expence, obj])
    setInp('')
    setPrio('4')
    setAmount('')
    setPayment('Online')
    setDateTime('')
    setDescription('')
  }

  return (
    <div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', maxWidth: '400px' }}>
        <input onChange={handleInp}
        
        type="text" value={inp} placeholder="Enter expense detail" />

        <select style={selectStyle} value={prio} onChange={handlePrio}>
          <option value="4">Priority</option>
          <option value="1">High</option>
          <option value="2">Medium</option>
          <option value="3">Low</option>
          <option value="5">Default</option>
        </select>

        <input type="number" value={amount} onChange={handleAmount} placeholder="Amount" />

        <select value={payment} onChange={handlePayment}>
          <option value="Online">Online</option>
          <option value="Offline">Offline</option>
          <option value="Card payment">Card payment</option>
          
        </select>

        <input type="datetime" value={dateTime} onChange={handleDateTime} />

        <input type="text" value={description} onChange={handleDescription} placeholder="Description" />

        <button  onClick={handleClick}>
          Add Expense Here...
        </button>
      </div>
    </div>
  )
}
