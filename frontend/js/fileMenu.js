const filePicker = document.getElementById("filePicker");
const addFileButton = document.getElementById("addFileButton");
const fileMenu = document.getElementById("fileMenu");

function openFileMenu() {
    fileMenu.hidden = false;
    addFileButton.setAttribute("aria-expanded", "true");
}

function closeFileMenu() {
    fileMenu.hidden = true;
    addFileButton.setAttribute("aria-expanded", "false");
}

function switchFileMenu() {
    if (fileMenu.hidden) {
        openFileMenu();
    } else {
        closeFileMenu();
    }
}

function closeWithOutsideClick(event) {
    if (!filePicker.contains(event.target)) {
        closeFileMenu();
    }
}

function closeWithEscape(event) {
    if (event.key === "Escape") {
        closeFileMenu();
    }
}

addFileButton.addEventListener("click", switchFileMenu);
document.addEventListener("click", closeWithOutsideClick);
document.addEventListener("keydown", closeWithEscape);