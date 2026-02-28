import React, { useState, useEffect } from 'react'
import '.FlashCardGrid.css'

const FlashCardGrid = () => {
    const flag = true;
    const [images, setimages] = useState([]);
     
    useEffect(() => {
        // Fetch flash cards from an API
        axios.get()
            .then(response => {

    }, [])

    return (
        <div className="flash-card-grid">
            {

            }
        </div>
    )
}

export default FlashCardGrid