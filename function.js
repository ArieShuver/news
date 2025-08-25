export function createArticle(title, imageUrl, author ) {
    const article = document.createElement("article");
    const h2 = document.createElement("h2");
    h2.innerText = title;
    const img = document.createElement("img");
    img.src = imageUrl;
    const h3 = document.createElement("h3");
    h3.innerText = author

    article.appendChild(h2);
    article.appendChild(img);
    article.appendChild(h3);
    return article
}
