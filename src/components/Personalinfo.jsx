import React from 'react'

const Personalinfo = ({name, surname, birthYear, city}) => {
  return (
    <div>
        <h1>{name} {surname}</h1>
        <p>{birthYear}</p>
        <p>{city}</p>
    </div>
  )
}

export default Personalinfo