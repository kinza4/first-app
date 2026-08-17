import React from 'react'
import"./card.css"
const Card = (props) => {
  return (
    <div>
      <div className='card'>
        <h1>{props.title}</h1>
        <img src={props.src} alt="" />
        <p style={{fontSize:10}}>{props.desc}</p>
      </div>
    </div>
  )
}

export default Card
