import React from 'react'
import { createRoot } from 'react-dom/client'

import App from './App.jsx'

// defining my own function
function MyApp(){
    const username = "Humayun"
    return (
        <h1>Welcome to Real World! {username}</h1>
    )
}

const reactElement = {
    type : 'a',
    props : {
        href : "https://google.com",
        target : "_blank",
    },
    children : "click to visit google!!"
}

const anotherElement = (
    <h1>Hello Lenovo</h1>
)

const anotherUser = "humayun"

const thirdElement = React.createElement(
    "a",
    {
        href:"https://google.com",
        target:"_blank",
    },
    "Google"
)

// render can accept component and function that returns JSX with its syntax.
createRoot(document.getElementById('root')).render(

    thirdElement

)