import { createHeader, home, addChild } from "./home.js";

const body = document.getElementById("body")
let title = document.querySelector("title");

export default function newPost() {
    body.innerHTML = "";
    title.innerText = "New-post";
    createHeader();
    createNewPost();
}

function createNewPost(){
    const container = document.createElement("container")
    const title = document.createElement("input")
    const content = document.createElement("input")
    const image = document.createElement("input")
    const submit = document.createElement("button")
    submit.innerText = "Submit"
    container.appendChild(title)
    container.appendChild(content)
    container.appendChild(image)
    container.appendChild(submit)
    body.appendChild(container)
}

