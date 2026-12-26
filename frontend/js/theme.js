const themeSwitch = document.getElementById("themeSwitch");

function showTheme(themeName) {
    if (themeName === "light") {
        document.body.classList.add("light-theme");
        themeSwitch.textContent = "Dark theme";
    } else {
        document.body.classList.remove("light-theme");
        themeSwitch.textContent = "Light theme";
    }
}

function switchTheme() {
    let newTheme = "light";

    if (document.body.classList.contains("light-theme")) {
        newTheme = "dark";
    }

    showTheme(newTheme);
    localStorage.setItem("theme", newTheme);
}

themeSwitch.addEventListener("click", switchTheme);
showTheme(localStorage.getItem("theme"));