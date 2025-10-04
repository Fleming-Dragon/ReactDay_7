import React from 'react'
import App from './App'

export const NameComp = (props) => {
    return (
        <div>

            <h4>Hello My name is {props.name}</h4>

            <NameComp2 props />
        </div>
    )
}

 