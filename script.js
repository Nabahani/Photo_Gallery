const btnEl = document.getElementById("btn");
const errorMessageEl = document.getElementById("error-message");
const imageWrapperEl = document.querySelector(".image-wrapper");


async function fetchImages() {
    const inputValue = document.getElementById("input").value;
    let images = "";

    if (inputValue < 1 || inputValue > 10) {
        errorMessageEl.style.display = "block";
        errorMessageEl.innerHTML = "Please enter a number between 0 to 11";
        return;
    }

    try {
        errorMessageEl.style.display = "none";
        btnEl.disabled = true;
        btnEl.innerText = "Loading...";
        btnEl.style.color = "lightgray";
        btnEl.style.backgroundColor = "darkgray";
        imageWrapperEl.innerHTML = `<img src="spinner.svg" style="width:70px; heigth:70px;">`
        await fetch(`https://api.unsplash.com/photos?per_page=${inputValue}&page=${Math.round(Math.random() * 1000)}&client_id=cUUXikCoCX7xEp-8YbRK_tY3bWcnwvgmOhRNi6lfKQE`).then((res) => res.json()).then((data) => {
            data.forEach((image) => {
                images += `
                    <img src="${image.urls.small}" alt="image">
                `
            })
        })

        imageWrapperEl.innerHTML = images;
        btnEl.disabled = false;
        btnEl.innerText = "Get Photos";
        btnEl.style.color = "white";
        btnEl.style.backgroundColor = "black";
    } catch (error) {
        imageWrapperEl.innerText = "An error happened, try again later.";
        btnEl.disabled = false;
        btnEl.innerText = "Get Photos";
        btnEl.style.color = "white";
        btnEl.style.backgroundColor = "black";
    }
}

btnEl.addEventListener("click", fetchImages);