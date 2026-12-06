function customRender(container, reactElement){
    // hardcoded way!
    // const element = document.createElement(reactElement.type)
    // element.innerText = reactElement.children
    // element.setAttribute("href", reactElement.props.href)
    // element.setAttribute("target", reactElement.props.target)
    // container.appendChild(element)

    // looping
    const element = document.createElement(reactElement.type)
    element.innerText = reactElement.children

    for(const key in reactElement.props){
        element.setAttribute(key, reactElement.props[key])
    }

    container.appendChild(element)
}


const container = document.querySelector("#root")
console.log(container)
const reactElement = {
    type : 'a',
    props : {
        href : "https://google.com",
        target : "_blank",
    },
    children : "click to visit google!!"
}

customRender(container, reactElement)