import React from 'react'
import { useEffect } from 'react';
import { useState } from 'react'

const State = () => {

    const [count, setCount] = useState(0);

    useEffect(() => {
        console.log("Count is ", count);
    }, [count]);

    return (
        <>
            <div>State</div>

            <button onClick={() => { setCount(count + 1) }}> Count is {count}</button>
        </>
    )
}

export default State