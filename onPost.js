import { addChild, click, renderNews ,createHeader} from "./home.js";
import { createArticle } from "./function.js";

const body = document.getElementById("body");

export default async function onPost() {
    body.innerHTML = "";
    createHeader();
    const posts = await renderNews();
    const post = posts[click.id - 1]
    const article = createArticle(post.content, post.urlToImage, post.author,)
    article.classList.add("onPost");

    body.appendChild(article);
}

