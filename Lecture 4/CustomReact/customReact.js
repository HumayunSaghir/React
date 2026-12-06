
function customRender(mainContainer, reactElement){
    /*
    HARD CODED
    const element = document.createElement(reactElement.type)
    element.innerText = reactElement.children
    element.setAttribute("href", reactElement.props.href)
    element.setAttribute("target", reactElement.props.target)
    mainContainer.appendChild(element)
    */

    const element = document.createElement(reactElement.type)
    element.innerText = reactElement.children

    for(const key in reactElement.props){
        element.setAttribute(key, reactElement.props[key])
    }

    mainContainer.appendChild(element)

}

const reactElement = {
    type : 'a',
    props : {
        href : "https://google.com",
        target : "_blank"
    },
    children: "Click me to visit google!!"
}


const mainContainer = document.querySelector("#root")
customRender(mainContainer, reactElement)