import React, { useState } from 'react'
import InpCol from './InpCol'
import Display from './Display'

export default function Expence() {
  let [Expence, setExpence] = useState([])

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <h2>Expense Tracker</h2>
      <InpCol Expence={Expence} setExpence={setExpence} />
      <Display></Display>

      
      </div>

  )
}
