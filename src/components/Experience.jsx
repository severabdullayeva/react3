import React from 'react'

const Experience = ({ role, projects, details }) => {
    return (
        <div>
            <h5>İş təcrübəsi</h5>
            <h3>{role}</h3>
            <p>{projects}</p>
            <ul>
                {details.map((item, index) => (
                    <li key={index}>{item}</li>
                ))}
            </ul>
        </div>
    )
}

export default Experience