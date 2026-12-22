import React from 'react'
import "./App.css"
import {Link} from 'react-router-dom'

export default function Header() {
  return (
    <div>
        <ol style={{
            display: 'flex',
            gap: '80px',
            listStyle : 'none',
            marginLeft: '20%',
            color: 'Red'
        }}>
        <li><Link to='/home'>Home</Link></li>
        <li>Contact</li>
        <li>About us</li>
        <li>Blogs</li>
        <li>sign in</li>
        </ol>
    </div>
  )
}
