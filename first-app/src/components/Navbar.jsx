import React from 'react'
import "./navbar.css"
import { useEffect } from "react"


const Navbar = (props) => {


  return (
    <div>
      <nav className='navbar'>
        <ul>
            <p>this is a nav bar of {props.color}</p>
            <li>{props.first}</li>
            <li>{props.second}</li>
            <li>{props.third}</li>
        </ul>
      </nav>
    </div>
  )
}

export default Navbar

