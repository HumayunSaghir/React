import React from 'react'
import { createRoot } from 'react-dom/client'

import App from './App.jsx'

function MyApp(){
    return(
        <h1>Hello World!!</h1>
    )
}

// const reactElement = {
//     type : 'a',
//     props : {
//         href : "https://google.com",
//         target : "_blank"
//     },
//     children: "Click me to visit google!!"
// }

const anotherElement = (
    <a href="https://google.com" target='_blank'>Visit Me!</a>
)

const thirdElement = React.createElement(
    "a",
    {
        href:"https://google.com",
        target:"_blank",
    },
    "Google"
)

createRoot(document.getElementById('root')).render(

    thirdElement

)