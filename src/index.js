import generateJoke from "./generate_joke";
import "./styles/main.scss";



const jokeBtn = document.getElementById("jokeBtn");
const jokeDisplay = document.getElementById("joke");
jokeBtn.addEventListener("click", async () => {
    const joke = await generateJoke();
    jokeDisplay.innerHTML = joke;
});