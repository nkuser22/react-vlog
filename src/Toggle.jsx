import React from 'react';
import {useState} from 'react';

function Toggle() {
    const [isOn, setIsOn] = useState(false);

    return (
        <div>

             {isOn ? <h1>The toggle is ON</h1> : <h1>The toggle is OFF</h1>}

             <h1>Toggle</h1>
             <p>Toggle State: {isOn ? "ON" : "OFF"}</p>


            <button onClick={() => setIsOn(!isOn)}>Toggle</button>
        </div>
    )
}

export default Toggle;
