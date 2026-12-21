import React from 'react'
import "./App.css"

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
        <li>Home</li>
        <li>Contact</li>
        <li>About us</li>
        <li>Blogs</li>
        <li>sign in</li>
        </ol>
    </div>
  )
}
