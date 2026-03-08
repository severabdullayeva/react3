import React from 'react'

const Contacts = ({ number, mail }) => {
    return (
        <div>
            <h5>Əlaqə məlumatları</h5>

            <p>{number}</p>
            <p>{mail}</p>

        </div>
    )
}

export default Contacts