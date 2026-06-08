// look back at the <readme.md> file for some hints //
// working API key //
const giphyApiKey = "MhAodEJIJxQMxW9XqxKjyXfNYdLoOIym";
const form = document.querySelector("#search-form");
const input = document.querySelector("#search-input");
const gifArea = document.querySelector("#gif-area");
const removeBtn = document.querySelector("#remove-btn");

form.addEventListener("submit", async function(e) {
    e.preventDefault();
    const searchTerm = input.value;
    const response = await axios.get("https://api.giphy.com/v1/gifs/search", {
        params: {
            q: searchTerm,
            api_key: giphyApiKey
        }
    });

    const gifs = response.data.data;
    const randomIndex = Math.floor(Math.random() * gifs.length);
    const gifUrl = gifs[randomIndex].images.original.url;

    const img = document.createElement("img");
    img.src = gifUrl;
    gifArea.append(img);
    input.value = "";
});

removeBtn.addEventListener("click", function() {
    gifArea.innerHTML = "";
});