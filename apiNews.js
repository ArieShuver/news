import { NEWS_API_KEY } from "./env.js";

async function getNews() {
    const url = `https://newsapi.org/v2/top-headlines?country=us&apiKey=${NEWS_API_KEY}`;
    const response = await fetch(url);
    const data = await response.json();
    localStorage.setItem("articles", JSON.stringify(data.articles));
    console.log(data);

    return data.articles;
}

export { getNews };
