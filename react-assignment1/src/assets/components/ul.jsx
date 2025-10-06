import React from 'react'

export default function Ul(props) {
  return (
    <div>
        <h3>My Academic Results: {props.cgpa}</h3>
        <h3>Skills:</h3>
        <ul>
            <li>Node.js</li>
            <li>JavaScript</li>
        </ul>
    </div>
  )
}
