let btn = document.querySelector("button");
let heading = document.querySelector("h1")

btn.onclick = function () {
    heading.innerHTML = "hello";
}

btn.onclick = function () {
    if (heading.innerHTML === "Lorem ipsum dolor sit amet.") {
        heading.innerHTML = "hello";
    } else {
        heading.innerHTML = "Lorem ipsum dolor sit amet.";
    }
};

