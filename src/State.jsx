import React from 'react';
import { useState } from 'react';

function State() {
    const [fruit, setFruit] = useState("banana");

    const changeFruit = () => {
        
        setFruit("mango");
    }

    return (

        <div>

            <h1>State</h1>
            <p>Fruit: {fruit}</p>
            
            <button onClick={changeFruit}> Change Fruit Name</button>
        </div>
    )
}

export default State;