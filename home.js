import { getNews } from "./apiNews.js";
import newPost from "./newPost.js"
import onPost from "./onPost.js"


const body = document.getElementById('body');
const title = document.querySelector("title");

export let click = "";
home();

function createHeader() {
    const header = document.createElement("header");
    createListener(header);
    const links = ["home", "new post", "post"];
    links.forEach(link => {
        addChild(header, link, "div");
        header.classList.add("header");
        document.body.appendChild(header);
    });
}
function createListener(element) {
    element.addEventListener("click", (event) => {
        console.log(event.target);
        click = event.target;
        routing(click);
    });
}

function story(data, id) {
    const article = document.createElement("article");
    const h2 = document.createElement("h2");
    const h3 = document.createElement("h3");
    const image = document.createElement("img");
    h2.innerText = data.title;
    h3.innerText = data.author;
    image.src = data.urlToImage
    article.appendChild(h2);
    article.appendChild(h3);
    article.appendChild(image);
    article.classList.add("article");
    article.id = id;
    article.classList.add("hover");
    createListener(article);
    return article;
}

export async function renderNews() {
    let articles = [];
    const data = localStorage.getItem("articles");
    if (data) {
        articles = JSON.parse(data);
    }
    else {
        articles = await getNews();
    }
    return articles;
}

async function showNews(articles) {
    const news = await articles;
    const container = document.createElement("section");
    container.classList.add("main");
    for (let i = 0; i < news.length; i++) {
        const articleElement = story(news[i], i + 1);
        container.appendChild(articleElement);
    }
    return container;
};

async function home() {
    title.innerText = "Home";
    body.innerHTML = "";
    createHeader();
    const articles = renderNews();
    const news = await showNews(articles);
    body.appendChild(news);
};

function addChild(element, child, tag) {
    const newElement = document.createElement(tag);
    newElement.innerText = child;
    newElement.classList.add("hover");
    element.appendChild(newElement);
}

function routing(path) {
    if (path.textContent === "home") {
        home();
    }
    else if (path.textContent === "new post") {
        newPost();
    }
    else if (path.id) {
        onPost();
    }
}
export { createHeader, routing, home, addChild, };       