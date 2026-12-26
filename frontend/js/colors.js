const colorButtons = document.querySelectorAll(".color-button");

function showColors(colorName) {
    document.body.classList.remove("teal", "black-white", "purple-blue");
    document.body.classList.add(colorName);

    colorButtons.forEach(function (colorButton) {
        if (colorButton.value === colorName) {
            colorButton.classList.add("selected-color");
        } else {
            colorButton.classList.remove("selected-color");
        }
    });
}

function chooseColors(event) {
    const colorName = event.target.value;

    showColors(colorName);
    localStorage.setItem("colors", colorName);
}

colorButtons.forEach(function (colorButton) {
    colorButton.addEventListener("click", chooseColors);
});

showColors(localStorage.getItem("colors") || "teal");