import React from 'react'
import UserContext from './UserContext';
import { useContext } from 'react';

const UseContext = () => {
    const username = "Ved";
    return (

        <UserContext.Provider value={username} >

            <Parent />
            <Child />
            <GrandChild />
        </UserContext.Provider>
    )
}
function Parent() {
    return <Child />;
}

function Child() {
    return <GrandChild />;

}
function GrandChild() {

    const username = useContext(UserContext);


    return <h2> Hello {username}</h2>
}
export default UseContext