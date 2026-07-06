import React, { useState } from 'react'
import Display from './TaskDisplay'
import Expence from './Expence'

export default function Display({}) {
  let [sort,setSort] = useState('')
  let [filter,setFilter] = useState('')

  function sortTask(event){
    let value = event.target.value

    if (value=='htl'){
      let updatedArr = [...Expence].sort((a,b)=>{
        return a.priority- b.priority
      })
      Expence.setExpence(updatedArr)
    }
    else if(value=='lth'){
      let updatedArr = [...Expence].sort((a,b)=>{
        return b.priority-a.priority
      })
       Expence.setExpence(updatedArr)
    }
  }

  function filterTask(event){
    let value = event.target.value

    if(value == 'at'){
      Expence.setExpence(Expence.task)
    }
    
  }

  

  return (
    <section >
      <div >
        <div >
          <h2 >Expence</h2>
          
        </div>

        <div >
          <select  onChange={sortTask} value={sort}>
            <option value="">Sort</option>
            <option value="htl">High to Low</option>
            <option value="lth">Low to High</option>
          </select>

          <select  onChange={filterTask} value={filter}>
            <option value="">Filter</option>
            <option value="at">All Tasks</option>
            <option value="com">Complete</option>
            <option value="incom">Incomplete</option>
          </select>
        </div>
      </div>

      <div >
        {Expence.length === 0 ? (
          <div>No tasks yet. Add one to get started.</div>
        ) : (
          Expence.map((el,i)=>{
            return <Display obj={el} srno={i+1} key={el.id} Task={Task} />
          })
        )}
      </div>
    </section>
  )
}
